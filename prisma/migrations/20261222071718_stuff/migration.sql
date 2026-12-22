-- DropForeignKey
ALTER TABLE "BrewEvent" DROP CONSTRAINT "BrewEvent_batchId_fkey";

-- AlterTable
ALTER TABLE "BrewEvent" ALTER COLUMN "name" DROP NOT NULL,
ALTER COLUMN "batchId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "BrewEvent" ADD CONSTRAINT "BrewEvent_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "Batch"("id") ON DELETE SET NULL ON UPDATE CASCADE;
