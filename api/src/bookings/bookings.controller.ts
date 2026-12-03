import { Controller, Body, Post, Req, UseGuards } from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import type { Request } from 'express';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Req() req: Request, @Body() createBookingDto: CreateBookingDto) {
    const user = req.user as {sub: number}

    return this.bookingsService.create(user.sub, createBookingDto);
  }
}
