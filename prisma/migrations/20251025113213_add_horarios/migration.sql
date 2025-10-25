/*
  Warnings:

  - You are about to drop the column `horario` on the `Reserva` table. All the data in the column will be lost.
  - Added the required column `horarioId` to the `Reserva` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Reserva" DROP CONSTRAINT "Reserva_pistaId_fkey";

-- AlterTable
ALTER TABLE "Reserva" DROP COLUMN "horario",
ADD COLUMN     "horarioId" INTEGER NOT NULL,
ALTER COLUMN "pistaId" DROP NOT NULL;

-- CreateTable
CREATE TABLE "Horario" (
    "id" SERIAL NOT NULL,
    "hora" TIMESTAMP(3) NOT NULL,
    "pistaId" INTEGER NOT NULL,

    CONSTRAINT "Horario_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Horario" ADD CONSTRAINT "Horario_pistaId_fkey" FOREIGN KEY ("pistaId") REFERENCES "Pista"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reserva" ADD CONSTRAINT "Reserva_horarioId_fkey" FOREIGN KEY ("horarioId") REFERENCES "Horario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reserva" ADD CONSTRAINT "Reserva_pistaId_fkey" FOREIGN KEY ("pistaId") REFERENCES "Pista"("id") ON DELETE SET NULL ON UPDATE CASCADE;
