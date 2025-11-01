import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aldea } from '../entities/aldea.entity';

@Injectable()
export class AldeasService {
  constructor(
    @InjectRepository(Aldea)
    private aldeasRepository: Repository<Aldea>,
  ) {}

  async findAll(): Promise<Aldea[]> {
    return this.aldeasRepository.find({
      relations: ['ninjas'],
    });
  }
}