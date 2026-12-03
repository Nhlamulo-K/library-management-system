import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
    constructor(private prisma: PrismaService) {}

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
                status: {not: 'CANCELLED'},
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
}
