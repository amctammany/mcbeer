-- AlterEnum
ALTER TYPE "AromaGroups" ADD VALUE 'Menthol';

-- DropForeignKey
ALTER TABLE "Batch" DROP CONSTRAINT "Batch_brewerId_fkey";

-- DropForeignKey
ALTER TABLE "Batch" DROP CONSTRAINT "Batch_vesselId_fkey";

-- AlterTable
ALTER TABLE "Batch" ALTER COLUMN "vesselId" DROP NOT NULL,
ALTER COLUMN "startDate" DROP NOT NULL,
ALTER COLUMN "brewerId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Batch" ADD CONSTRAINT "Batch_brewerId_fkey" FOREIGN KEY ("brewerId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Batch" ADD CONSTRAINT "Batch_vesselId_fkey" FOREIGN KEY ("vesselId") REFERENCES "Vessel"("id") ON DELETE SET NULL ON UPDATE CASCADE;
