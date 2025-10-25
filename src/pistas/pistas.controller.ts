import { Controller, Get, Post, Body, Delete, Param, Query } from '@nestjs/common';
import { PistasService } from './pistas.service';

@Controller('pistas')
export class PistasController {
  constructor(private readonly pistasService: PistasService) {}

  @Get()
  findAll() {
    return this.pistasService.findAll();
  }

  @Post()
  create(@Body() body: { nombre: string }) {
    return this.pistasService.create(body.nombre);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.pistasService.delete(Number(id));
  }

  @Get('horarios')
  async getPistasConHorarios(@Query('fecha') fecha: string) {
    return this.pistasService.getPistasConHorarios(fecha);
  }
}
