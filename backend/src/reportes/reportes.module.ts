import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportesController } from './reportes.controller';
import { ReportesService } from './reportes.service';
import { Ninja } from '../entities/ninja.entity';
import { Mision } from '../entities/mision.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ninja, Mision])],
  controllers: [ReportesController],
  providers: [ReportesService],
})
export class ReportesModule {}