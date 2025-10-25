import { Module } from '@nestjs/common';
import { PistasService } from './pistas.service';
import { PistasController } from './pistas.controller';

@Module({
  controllers: [PistasController],
  providers: [PistasService],
})
export class PistasModule {}
