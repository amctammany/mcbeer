/*
  Warnings:

  - You are about to drop the column `sweet` on the `HopSensoryPanel` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "HopSensoryPanel" DROP COLUMN "sweet",
ADD COLUMN     "sweetAromatic" DOUBLE PRECISION DEFAULT 0;
