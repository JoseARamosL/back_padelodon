import { Controller, Get, Post, Body } from '@nestjs/common';
import { ReservasService } from './reservas.service';

@Controller('reservas')
export class ReservasController {
  constructor(private readonly reservasService: ReservasService) {}

  @Get()
  findAll() {
    return this.reservasService.findAll();
  }

  @Post()
  create(@Body() body: {
    pistaId: number;
    horario: string;
    nombre: string;
    codigoPostal: string;
    telefono: string;
  }) {
    return this.reservasService.createReserva({
      ...body,
      horario: new Date(body.horario),
    });
  }
}
