import { Controller, Get } from '@nestjs/common';
import { JutsusService } from './jutsus.service';

@Controller('jutsus')
export class JutsusController {
  constructor(private readonly jutsusService: JutsusService) {}

  @Get()
  findAll() {
    return this.jutsusService.findAll();
  }
}