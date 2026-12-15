import { Controller, Body, Post, Req, UseGuards, Get, Patch, Param, ParseIntPipe } from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import type { Request } from 'express';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { RolesGuard } from '../auth/roles.guard.js';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get('/spaces')
  findAllSpaces() {
    return this.bookingsService.findAllSpaces();
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Req() req: Request, @Body() createBookingDto: CreateBookingDto) {
    const user = req.user as {userId: number}

    return this.bookingsService.create(user.userId, createBookingDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Get()
  findAll() {
    return this.bookingsService.findAll();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateBookingDto: UpdateBookingDto) {
    return this.bookingsService.update(id, updateBookingDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my')
  findMy(@Req() req: Request) {
    const user = req.user as {userId: number};

    return this.bookingsService.findMy(user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    const user = req.user as {userId: number; role: string};

    return this.bookingsService.findOne(id, user.userId, user.role);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/cancel')
  cancel(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    const user = req.user as {userId: number; role: string};

    return this.bookingsService.cancel(id, user.userId, user.role);
  }
}
