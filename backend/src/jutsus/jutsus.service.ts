import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Jutsu } from '../entities/jutsu.entity';

@Injectable()
export class JutsusService {
  constructor(
    @InjectRepository(Jutsu)
    private jutsusRepository: Repository<Jutsu>,
  ) {}

  async findAll(): Promise<Jutsu[]> {
    return this.jutsusRepository.find({
      relations: ['ninjas'],
    });
  }
}