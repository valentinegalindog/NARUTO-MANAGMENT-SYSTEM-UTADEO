import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NinjasController } from './ninjas.controller';
import { NinjasService } from './ninjas.service';
import { Ninja } from '../entities/ninja.entity';
import { Aldea } from '../entities/aldea.entity';
import { Jutsu } from '../entities/jutsu.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ninja, Aldea, Jutsu])],
  controllers: [NinjasController],
  providers: [NinjasService],
  exports: [NinjasService],
})
export class NinjasModule {}