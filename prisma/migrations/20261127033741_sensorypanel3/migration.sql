/*
  Warnings:

  - You are about to drop the column `characteristicAromaId` on the `HopSensoryPanel` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "HopSensoryPanel" DROP CONSTRAINT "HopSensoryPanel_characteristicAromaId_fkey";

-- AlterTable
ALTER TABLE "HopSensoryPanel" DROP COLUMN "characteristicAromaId";

-- CreateTable
CREATE TABLE "_CharacteristicAromaToHopSensoryPanel" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CharacteristicAromaToHopSensoryPanel_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_CharacteristicAromaToHopSensoryPanel_B_index" ON "_CharacteristicAromaToHopSensoryPanel"("B");

-- AddForeignKey
ALTER TABLE "_CharacteristicAromaToHopSensoryPanel" ADD CONSTRAINT "_CharacteristicAromaToHopSensoryPanel_A_fkey" FOREIGN KEY ("A") REFERENCES "CharacteristicAroma"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CharacteristicAromaToHopSensoryPanel" ADD CONSTRAINT "_CharacteristicAromaToHopSensoryPanel_B_fkey" FOREIGN KEY ("B") REFERENCES "HopSensoryPanel"("id") ON DELETE CASCADE ON UPDATE CASCADE;
