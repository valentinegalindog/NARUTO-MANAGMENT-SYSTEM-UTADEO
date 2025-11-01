import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ninja } from '../entities/ninja.entity';
import { Aldea } from '../entities/aldea.entity';
import { Jutsu } from '../entities/jutsu.entity';
import { CreateNinjaDto } from './dto/create-ninja.dto';

@Injectable()
export class NinjasService {
  constructor(
    @InjectRepository(Ninja)
    private ninjasRepository: Repository<Ninja>,
    @InjectRepository(Aldea)
    private aldeasRepository: Repository<Aldea>,
    @InjectRepository(Jutsu)
    private jutsusRepository: Repository<Jutsu>,
  ) {}

  async create(createNinjaDto: CreateNinjaDto): Promise<Ninja> {
    const aldea = await this.aldeasRepository.findOne({
      where: { id: createNinjaDto.aldea_id }
    });

    if (!aldea) {
      throw new NotFoundException('Aldea no encontrada');
    }

    const ninja = this.ninjasRepository.create({
      ...createNinjaDto,
      aldea,
    });

    if (createNinjaDto.jutsu_ids && createNinjaDto.jutsu_ids.length > 0) {
      const jutsus = await this.jutsusRepository.findByIds(createNinjaDto.jutsu_ids);
      ninja.jutsus = jutsus;
    }

    return this.ninjasRepository.save(ninja);
  }

  async findAll(): Promise<Ninja[]> {
    return this.ninjasRepository.find({
      relations: ['aldea', 'jutsus', 'misionesAsignadas', 'misionesAsignadas.mision'],
    });
  }

  async findOne(id: number): Promise<Ninja> {
    const ninja = await this.ninjasRepository.findOne({
      where: { id },
      relations: ['aldea', 'jutsus', 'misionesAsignadas', 'misionesAsignadas.mision'],
    });

    if (!ninja) {
      throw new NotFoundException(`Ninja con ID ${id} no encontrado`);
    }

    return ninja;
  }

  async update(id: number, updateNinjaDto: CreateNinjaDto): Promise<Ninja> {
    const ninja = await this.findOne(id);
    
    Object.assign(ninja, updateNinjaDto);
    
    if (updateNinjaDto.aldea_id) {
      const aldea = await this.aldeasRepository.findOne({
        where: { id: updateNinjaDto.aldea_id }
      });
      if (aldea) {
        ninja.aldea = aldea;
      }
    }

    return this.ninjasRepository.save(ninja);
  }

  async remove(id: number): Promise<void> {
    const ninja = await this.findOne(id);
    await this.ninjasRepository.remove(ninja);
  }

  async aprenderJutsu(ninjaId: number, jutsuId: number): Promise<Ninja> {
    const ninja = await this.ninjasRepository.findOne({
      where: { id: ninjaId },
      relations: ['jutsus'],
    });

    const jutsu = await this.jutsusRepository.findOne({
      where: { id: jutsuId },
    });

    if (!ninja || !jutsu) {
      throw new NotFoundException('Ninja o Jutsu no encontrado');
    }

    // Verificar si ya conoce el jutsu
    const yaConoce = ninja.jutsus.some(j => j.id === jutsuId);
    if (!yaConoce) {
      ninja.jutsus.push(jutsu);
      return this.ninjasRepository.save(ninja);
    }

    return ninja;
  }
}