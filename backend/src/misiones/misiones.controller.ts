import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { MisionesService } from './misiones.service';
import { CreateMisionDto } from './dto/create-mision.dto';

@Controller('misiones')
export class MisionesController {
  constructor(private readonly misionesService: MisionesService) {}

  @Post()
  create(@Body() createMisionDto: CreateMisionDto) {
    return this.misionesService.create(createMisionDto);
  }

  @Get()
  findAll() {
    return this.misionesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.misionesService.findOne(+id);
  }

  @Post(':id/asignar/:ninjaId')
  asignarMision(@Param('id') id: string, @Param('ninjaId') ninjaId: string) {
    return this.misionesService.asignarMision(+id, +ninjaId);
  }

  @Post(':id/completar/:ninjaId')
  completarMision(@Param('id') id: string, @Param('ninjaId') ninjaId: string) {
    return this.misionesService.completarMision(+id, +ninjaId);
  }
}