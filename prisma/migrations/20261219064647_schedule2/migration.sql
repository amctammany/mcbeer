/*
  Warnings:

  - A unique constraint covering the columns `[breweryId]` on the table `BrewSchedule` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "BrewSchedule_breweryId_key" ON "BrewSchedule"("breweryId");
