import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {
    constructor(private prisma: PrismaService) {}

    findAllSpaces() {
        return this.prisma.space.findMany({orderBy: {name: 'asc'}})
    }

    async create(userId: number, createbookingDto: CreateBookingDto) {
        const startTime = new Date(createbookingDto.startTime)
        const endTime = new Date(createbookingDto.endTime)

        if (startTime >= endTime) {
            throw new BadRequestException('End time must be after start time');
        }

        const space = await this.prisma.space.findUnique({
            where: {id: createbookingDto.spaceId},
        });

        if (!space) {
            throw new NotFoundException('Space not found');
        }

        const conflictBooking = await this.prisma.booking.findFirst({
            where: {
                spaceId: createbookingDto.spaceId,
                status: {notIn: ['CANCELLED', 'REJECTED']},
                startTime: {lt: endTime},
                endTime: {gt: startTime},
            }
        });

        if (conflictBooking) {
            throw new ConflictException('This space is already booked for that time');
        }

        return this.prisma.booking.create({
            data: {
                userId,
                spaceId: createbookingDto.spaceId,
                startTime,
                endTime,
            }
        })
    }

    findAll() {
        return this.prisma.booking.findMany({
            include: {
                space: true,
                user: {
                    select: {
                        id: true,
                        username: true,
                        role: true,
                    }
                }
            },
            orderBy: {createdAt: 'desc'}
        });
    }

    findMy(userId: number) {
        return this.prisma.booking.findMany({
            where: {userId},
            include: {space: true},
            orderBy: {createdAt: 'desc'}
        });
    }

    async findOne(id: number, userId: number, role: string) {
        const booking = await this.prisma.booking.findUnique({
            where: {id},
            include: {
                space: true,
                user: {
                    select: {
                        id: true,
                        username: true,
                        role: true,
                    }
                }
            }
        });

        if (booking === null) {
            throw new NotFoundException('Booking not found')
        }

        if (booking.userId !== userId && role !== 'LIBRARIAN') {
            throw new NotFoundException('Booking not found')
        }

        return booking;
    }

    async update(id: number, updateBookingDto: UpdateBookingDto) {
        const booking = await this.prisma.booking.findUnique({where: {id}});

        if (!booking) {throw new NotFoundException('Booking not found');}

        if (booking.status !== 'PENDING') {throw new BadRequestException('Only pending bookings can be updated');}

        if (updateBookingDto.status !== 'CONFIRMED' && updateBookingDto.status !== 'REJECTED') {
            throw new BadRequestException('Invalid booking status change');
        }

        return this.prisma.booking.update({
            where: {id},
            data: {status: updateBookingDto.status},
        });
    }

    async cancel(id: number, userId: number, role: string) {
        const booking = await this.prisma.booking.findUnique({where: {id}});

        if (booking === null) {
            throw new NotFoundException('Booking not found')
        }

        if (booking.userId !== userId && role !== 'LIBRARIAN') {
            throw new NotFoundException('Booking not found');
        }

        if (booking.status === 'CANCELLED') {
            throw new BadRequestException('Booking is already cancelled');
        }

        return this.prisma.booking.update({
            where: {id},
            data: {status: 'CANCELLED'},
        });
    }
}
