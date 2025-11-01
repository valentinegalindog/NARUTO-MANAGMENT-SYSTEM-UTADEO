import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JutsusController } from './jutsus.controller';
import { JutsusService } from './jutsus.service';
import { Jutsu } from '../entities/jutsu.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Jutsu])],
  controllers: [JutsusController],
  providers: [JutsusService],
})
export class JutsusModule {}