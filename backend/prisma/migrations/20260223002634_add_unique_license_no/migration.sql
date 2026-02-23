/*
  Warnings:

  - A unique constraint covering the columns `[licenseNo]` on the table `Booking` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Booking_licenseNo_key" ON "Booking"("licenseNo");
