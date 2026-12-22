-- DropForeignKey
ALTER TABLE "Recipe" DROP CONSTRAINT "Recipe_breweryId_fkey";

-- AlterTable
ALTER TABLE "Recipe" ALTER COLUMN "breweryId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Recipe" ADD CONSTRAINT "Recipe_breweryId_fkey" FOREIGN KEY ("breweryId") REFERENCES "Brewery"("id") ON DELETE SET NULL ON UPDATE CASCADE;
