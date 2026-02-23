/*
  Warnings:

  - A unique constraint covering the columns `[plateNumber]` on the table `Car` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Car" ADD COLUMN     "airConditioning" BOOLEAN DEFAULT true,
ADD COLUMN     "color" TEXT,
ADD COLUMN     "mileage" INTEGER,
ADD COLUMN     "plateNumber" TEXT,
ADD COLUMN     "seats" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "Car_plateNumber_key" ON "Car"("plateNumber");
