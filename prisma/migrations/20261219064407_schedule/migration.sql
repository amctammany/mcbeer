-- CreateEnum
CREATE TYPE "BrewEventType" AS ENUM ('Brew', 'Transfer', 'Addition', 'Keg');

-- CreateTable
CREATE TABLE "BrewSchedule" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "breweryId" TEXT NOT NULL,

    CONSTRAINT "BrewSchedule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BrewEvent" (
    "id" TEXT NOT NULL,
    "type" "BrewEventType" NOT NULL,
    "name" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "duration" INTEGER NOT NULL,
    "brewerId" TEXT,
    "brewScheduleId" TEXT NOT NULL,
    "batchId" TEXT NOT NULL,
    "vesselId" TEXT NOT NULL,

    CONSTRAINT "BrewEvent_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "BrewSchedule" ADD CONSTRAINT "BrewSchedule_breweryId_fkey" FOREIGN KEY ("breweryId") REFERENCES "Brewery"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BrewEvent" ADD CONSTRAINT "BrewEvent_brewerId_fkey" FOREIGN KEY ("brewerId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BrewEvent" ADD CONSTRAINT "BrewEvent_brewScheduleId_fkey" FOREIGN KEY ("brewScheduleId") REFERENCES "BrewSchedule"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BrewEvent" ADD CONSTRAINT "BrewEvent_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "Batch"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BrewEvent" ADD CONSTRAINT "BrewEvent_vesselId_fkey" FOREIGN KEY ("vesselId") REFERENCES "Vessel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
