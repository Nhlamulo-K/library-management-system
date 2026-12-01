import { Controller, Get, Post, Body, Patch, Param, Delete, Req, UseGuards } from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(private readonly borrowRequestsService: BorrowRequestsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Req() req: Request, @Body() createBorrowRequestDto: CreateBorrowRequestDto) {
    const user =req.user as {sub: number}
    
    return this.borrowRequestsService.create(user.sub, createBorrowRequestDto);
  }

  @Get()
  findAll() {
    return this.borrowRequestsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.borrowRequestsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBorrowRequestDto: UpdateBorrowRequestDto) {
    return this.borrowRequestsService.update(+id, updateBorrowRequestDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.borrowRequestsService.remove(+id);
  }
}
