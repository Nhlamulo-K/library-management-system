import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { calculateFine } from './fine-calculator.js';

const FINE_RATE_PER_DAY = 5;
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
    return this.prisma.borrowRequest.findMany({
      include: {
        book: true,
        user:{
          select: {
            id: true,
            username: true,
            role: true,
          },
        },
      },
      orderBy: {requestDate: 'desc',},
    });
  }

  findMy(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: {userId},
      include: {book: true},
      orderBy: {requestDate: 'desc'},
    });
  }

  async findOne(id: number, userId: number, role: string) {
    const borrowRequest = await this.prisma.borrowRequest.findUnique({
      where: {id},
      include: {
        book: true,
        user: {
          select: {
            id: true,
            username: true,
            role: true,
          }
        }
      }
    });

    if (borrowRequest === null) {
      throw new NotFoundException('Borrow request not found');
    }

    if (borrowRequest.userId !== userId && role !== 'LIBRARIAN') {
      throw new NotFoundException('Borrow request not found')
    }

    return borrowRequest;
  }
  
  async update(id: number, updateBorrowRequestDto: UpdateBorrowRequestDto) {
    const borrowRequest = await this.prisma.borrowRequest.findUnique({
      where: {id},
    });

    if (!borrowRequest) {
      throw new NotFoundException('Borrow request not found')
    }

    const newStatus = updateBorrowRequestDto.status;

    if (borrowRequest.status !== 'PENDING' && borrowRequest.status !== 'APPROVED') {
      throw new BadRequestException('This borrow request can no longer be updated');
    }

    if (newStatus === 'APPROVED' || newStatus === 'REJECTED') {
      if (borrowRequest.status !== 'PENDING') {
        throw new BadRequestException('Only pending requests can be approved or rejected');
      }
    }

    if (newStatus === 'RETURNED') {
      if (borrowRequest.status !== 'APPROVED') {
        throw new BadRequestException('Only approved borrow requests can be returned');
      }
      const returnDate = new Date();

      const fineAmount = calculateFine(
        borrowRequest.dueDate,
        returnDate,
        FINE_RATE_PER_DAY,
      );

      return this.prisma.borrowRequest.update({
        where: {id},
        data: {
          status: newStatus,
          returnDate,
          fineAmount,
        },
      });
    }

    if (newStatus !== 'APPROVED' && newStatus !== 'REJECTED') {
      throw new BadRequestException('Invalid borrow request status change');
    }

    return this.prisma.borrowRequest.update({
      where: {id},
      data: {status: newStatus},
    });
  }

  async cancel(id: number, userId: number) {
    const borrowRequest = await this.prisma.borrowRequest.findUnique({where: {id},});

    if (!borrowRequest || borrowRequest.userId !== userId) {
      throw new NotFoundException('Borrow request not found');
    }

    if (borrowRequest.status !== 'PENDING') {
      throw new BadRequestException('Only pending borrow requests can be cancelled',)
    }

    return this.prisma.borrowRequest.update({
      where: {id},
      data: {status: 'CANCELLED'},
    })
  }

  async remove(id: number) {
    const borrowRequest = await this.prisma.borrowRequest.findUnique({
      where: {id},
    });

    if (borrowRequest === null) {
      throw new NotFoundException('Borrow request not found');
    }
    return this.prisma.borrowRequest.delete({where: {id}});
  }
}
