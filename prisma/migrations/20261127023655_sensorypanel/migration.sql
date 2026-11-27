-- CreateEnum
CREATE TYPE "AromaGroups" AS ENUM ('DriedFruit', 'Berry', 'StoneFruit', 'Pomme', 'Melon', 'Tropical', 'Citrus', 'Floral', 'Herbal', 'Vegetal', 'Grassy', 'Earthy', 'Woody', 'Spicy', 'SweetAromatic', 'OnionGarlic', 'Dank', 'OffFlavors');

-- CreateTable
CREATE TABLE "HopSensoryPanel" (
    "id" TEXT NOT NULL,
    "hopId" TEXT NOT NULL,
    "source" TEXT,
    "userId" TEXT,
    "citrus" DOUBLE PRECISION DEFAULT 0,
    "floral" DOUBLE PRECISION DEFAULT 0,
    "fruity" DOUBLE PRECISION DEFAULT 0,
    "sweet" DOUBLE PRECISION DEFAULT 0,
    "spicy" DOUBLE PRECISION DEFAULT 0,
    "menthol" DOUBLE PRECISION DEFAULT 0,
    "herbal" DOUBLE PRECISION DEFAULT 0,
    "grassy" DOUBLE PRECISION DEFAULT 0,
    "woody" DOUBLE PRECISION DEFAULT 0,
    "berry" DOUBLE PRECISION DEFAULT 0,
    "stoneFruit" DOUBLE PRECISION DEFAULT 0,
    "tropical" DOUBLE PRECISION DEFAULT 0,
    "onionGarlic" DOUBLE PRECISION DEFAULT 0,
    "driedFruit" DOUBLE PRECISION DEFAULT 0,
    "dank" DOUBLE PRECISION DEFAULT 0,
    "offFlavors" DOUBLE PRECISION DEFAULT 0,
    "year" INTEGER,
    "producer" TEXT,
    "batchInfo" TEXT,
    "lotNumber" TEXT,
    "notes" TEXT,
    "characteristicAromaId" TEXT,

    CONSTRAINT "HopSensoryPanel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CharacteristicAroma" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "group" "AromaGroups" NOT NULL,

    CONSTRAINT "CharacteristicAroma_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CharacteristicAroma_id_key" ON "CharacteristicAroma"("id");

-- CreateIndex
CREATE UNIQUE INDEX "CharacteristicAroma_name_group_key" ON "CharacteristicAroma"("name", "group");

-- AddForeignKey
ALTER TABLE "HopSensoryPanel" ADD CONSTRAINT "HopSensoryPanel_hopId_fkey" FOREIGN KEY ("hopId") REFERENCES "Hop"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HopSensoryPanel" ADD CONSTRAINT "HopSensoryPanel_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HopSensoryPanel" ADD CONSTRAINT "HopSensoryPanel_characteristicAromaId_fkey" FOREIGN KEY ("characteristicAromaId") REFERENCES "CharacteristicAroma"("id") ON DELETE SET NULL ON UPDATE CASCADE;
