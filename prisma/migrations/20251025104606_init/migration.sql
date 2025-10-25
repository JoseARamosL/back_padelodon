-- CreateTable
CREATE TABLE "Pista" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "Pista_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Reserva" (
    "id" SERIAL NOT NULL,
    "pistaId" INTEGER NOT NULL,
    "horario" TIMESTAMP(3) NOT NULL,
    "nombre" TEXT NOT NULL,
    "codigoPostal" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "estado" TEXT NOT NULL DEFAULT 'libre',

    CONSTRAINT "Reserva_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Reserva" ADD CONSTRAINT "Reserva_pistaId_fkey" FOREIGN KEY ("pistaId") REFERENCES "Pista"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
