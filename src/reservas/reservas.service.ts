import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReservasService {
  constructor(private prisma: PrismaService) {}

  // Crear una reserva
  async crearReserva(reservaDto: { horarioId: number; nombre: string; codigoPostal: string; telefono: string; }) {
  return this.prisma.reserva.create({
    data: {
      horarioId: reservaDto.horarioId,
      nombre: reservaDto.nombre,
      codigoPostal: reservaDto.codigoPostal,
      telefono: reservaDto.telefono,
      estado: 'reservada',
    },
  });
}

  // Listar todas las reservas
  findAll() {
    return this.prisma.reserva.findMany({
      include: { pista: true },
    });
  }
}
