import { Module } from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { BorrowRequestsController } from './borrow-requests.controller.js';

@Module({
  controllers: [BorrowRequestsController],
  providers: [BorrowRequestsService],
})
export class BorrowRequestsModule {}
