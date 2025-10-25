import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PistasService {
  constructor(private prisma: PrismaService) {}

  // Listar todas las pistas con sus reservas
  findAll() {
    return this.prisma.pista.findMany({
      include: { reservas: true },
    });
  }

  // Crear una nueva pista
  create(nombre: string) {
    return this.prisma.pista.create({
      data: { nombre },
    });
  }

  // Borrar una pista por ID
  delete(id: number) {
    return this.prisma.pista.delete({
      where: { id },
    });
  }

  // Devuelve todas las pistas con horarios de un día específico
  async horariosPorDia(fecha: string) {
    const inicio = new Date(fecha);
    inicio.setHours(0, 0, 0, 0);

    const fin = new Date(fecha);
    fin.setHours(23, 59, 59, 999);

    const pistas = await this.prisma.pista.findMany({
      include: {
        reservas: {
          where: {
            horario: {
              gte: inicio,
              lte: fin,
            },
          },
        },
      },
    });

    // Crear un array de horarios para cada pista
    return pistas.map(pista => ({
      id: pista.id,
      nombre: pista.nombre,
      horarios: pista.reservas.map(r => ({
        id: r.id,
        horario: r.horario,
        estado: r.estado,
      })),
    }));
  }

  async getPistasConHorarios(fecha: string) {
    return this.prisma.pista.findMany({
      include: {
        horarios: {
          where: {
            hora: {
              gte: new Date(fecha + "T00:00:00.000Z"),
              lt: new Date(fecha + "T23:59:59.999Z"),
            },
          },
          include: {
            reservas: true,
          },
        },
      },
    });
  }
}
