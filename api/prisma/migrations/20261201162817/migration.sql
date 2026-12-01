/*
  Warnings:

  - The `status` column on the `BorrowRequest` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "BorrowRequest" DROP COLUMN "status",
ADD COLUMN     "status" "BorrowStatus" NOT NULL DEFAULT 'PENDING';
