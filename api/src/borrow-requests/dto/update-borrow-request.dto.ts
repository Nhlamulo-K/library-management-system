import { PartialType } from '@nestjs/mapped-types';
import { CreateBorrowRequestDto } from './create-borrow-request.dto.js';

export class UpdateBorrowRequestDto extends PartialType(CreateBorrowRequestDto) {}
