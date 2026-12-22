/*
  Warnings:

  - Made the column `name` on table `BrewEvent` required. This step will fail if there are existing NULL values in that column.
  - Made the column `batchId` on table `BrewEvent` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "BrewEvent" DROP CONSTRAINT "BrewEvent_batchId_fkey";

-- AlterTable
ALTER TABLE "BrewEvent" ALTER COLUMN "name" SET NOT NULL,
ALTER COLUMN "batchId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "BrewEvent" ADD CONSTRAINT "BrewEvent_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "Batch"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
