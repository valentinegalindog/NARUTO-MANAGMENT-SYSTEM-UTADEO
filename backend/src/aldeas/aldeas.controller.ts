import { Controller, Get } from '@nestjs/common';
import { AldeasService } from './aldeas.service';

@Controller('aldeas')
export class AldeasController {
  constructor(private readonly aldeasService: AldeasService) {}

  @Get()
  findAll() {
    return this.aldeasService.findAll();
  }
}