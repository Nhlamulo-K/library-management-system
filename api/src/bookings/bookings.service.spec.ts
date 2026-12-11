import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { BookingsService } from './bookings.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('BookingsService', () => {
    let service: BookingsService;
    let prisma: PrismaService;

    const mockPrisma = {
        space: {
            findUnique: vi.fn(),
        },
        booking: {
            findFirst: vi.fn(),
            create: vi.fn(),
        },
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                BookingsService,
                {
                    provide: PrismaService,
                    useValue: mockPrisma,
                },
            ],
        }).compile();

        service = module.get<BookingsService>(BookingsService);
        prisma = module.get<PrismaService>(PrismaService);
    });

    it('should reject a booking when the end time is before the start time', async () => {
        const bookingDto = {
            spaceId: 1,
            startTime: '2026-12-15T12:00:00',
            endTime: '2026-12-15T10:00:00',
        };

        await expect(service.create(1, bookingDto))
            .rejects.toThrow('End time must be after start time');
    });

    it('should reject a booking when the space does not exist', async () => {
        mockPrisma.space.findUnique.mockResolvedValue(null);

        const bookingDto = {
            spaceId: 999,
            startTime: '2026-12-15T10:00:00',
            endTime: '2026-12-15T12:00:00',
        };

        await expect(service.create(1, bookingDto))
            .rejects.toThrow('Space not found');
    });

    it('should reject a booking when the space is already booked', async () => {
        mockPrisma.space.findUnique.mockResolvedValue({ id: 1 });
        mockPrisma.booking.findFirst.mockResolvedValue({ id: 10 });

        const bookingDto = {
            spaceId: 1,
            startTime: '2026-12-15T10:00:00',
            endTime: '2026-12-15T12:00:00',
        };

        await expect(service.create(1, bookingDto))
            .rejects.toThrow('This space is already booked for that time');
    });

    it('should create a booking when the space is available', async () => {
        mockPrisma.space.findUnique.mockResolvedValue({ id: 1 });
        mockPrisma.booking.findFirst.mockResolvedValue(null);
        mockPrisma.booking.create.mockResolvedValue({
            id: 1,
            userId: 1,
            spaceId: 1,
        });

        const bookingDto = {
            spaceId: 1,
            startTime: '2026-12-15T10:00:00',
            endTime: '2026-12-15T12:00:00',
        };

        const result = await service.create(1, bookingDto);

        expect(result).toBeDefined();
        expect(mockPrisma.booking.create).toHaveBeenCalled();
    });
});
