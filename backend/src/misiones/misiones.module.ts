import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MisionesController } from './misiones.controller';
import { MisionesService } from './misiones.service';
import { Mision } from '../entities/mision.entity';
import { Ninja } from '../entities/ninja.entity';
import { NinjaMision } from '../entities/ninja-mision.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Mision, Ninja, NinjaMision])],
  controllers: [MisionesController],
  providers: [MisionesService],
  exports: [MisionesService],
})
export class MisionesModule {}