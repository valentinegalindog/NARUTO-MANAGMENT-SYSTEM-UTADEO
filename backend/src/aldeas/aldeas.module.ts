import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AldeasController } from './aldeas.controller';
import { AldeasService } from './aldeas.service';
import { Aldea } from '../entities/aldea.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Aldea])],
  controllers: [AldeasController],
  providers: [AldeasService],
})
export class AldeasModule {}