import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { PistasModule } from './pistas/pistas.module';
import { ReservasModule } from './reservas/reservas.module';

@Module({
  imports: [PrismaModule, PistasModule, ReservasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
