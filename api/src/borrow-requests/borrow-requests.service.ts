import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, createBorrowRequestDto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: {id: createBorrowRequestDto.bookId},
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: createBorrowRequestDto.bookId,
        dueDate,
      },
    });
  }

  findAll() {
    return `This action returns all borrowRequests`;
  }

  findOne(id: number) {
    return `This action returns a #${id} borrowRequest`;
  }

  update(id: number, updateBorrowRequestDto: UpdateBorrowRequestDto) {
    return `This action updates a #${id} borrowRequest`;
  }

  remove(id: number) {
    return `This action removes a #${id} borrowRequest`;
  }
}
