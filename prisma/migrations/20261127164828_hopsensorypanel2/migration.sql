/*
  Warnings:

  - You are about to drop the column `hopId` on the `HopSensoryPanel` table. All the data in the column will be lost.
  - Added the required column `hopSlug` to the `HopSensoryPanel` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "HopSensoryPanel" DROP CONSTRAINT "HopSensoryPanel_hopId_fkey";

-- AlterTable
ALTER TABLE "HopSensoryPanel" DROP COLUMN "hopId",
ADD COLUMN     "hopSlug" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "HopSensoryPanel" ADD CONSTRAINT "HopSensoryPanel_hopSlug_fkey" FOREIGN KEY ("hopSlug") REFERENCES "Hop"("slug") ON DELETE RESTRICT ON UPDATE CASCADE;
