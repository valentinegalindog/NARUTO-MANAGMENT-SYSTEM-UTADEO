import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mision } from '../entities/mision.entity';
import { Ninja } from '../entities/ninja.entity';
import { NinjaMision } from '../entities/ninja-mision.entity';
import { CreateMisionDto } from './dto/create-mision.dto';

@Injectable()
export class MisionesService {
  constructor(
    @InjectRepository(Mision)
    private misionesRepository: Repository<Mision>,
    @InjectRepository(Ninja)
    private ninjasRepository: Repository<Ninja>,
    @InjectRepository(NinjaMision)
    private ninjaMisionRepository: Repository<NinjaMision>,
  ) {}

  async create(createMisionDto: CreateMisionDto): Promise<Mision> {
    const mision = this.misionesRepository.create(createMisionDto);
    return this.misionesRepository.save(mision);
  }

  async findAll(): Promise<Mision[]> {
    return this.misionesRepository.find({
      relations: ['ninjasAsignados', 'ninjasAsignados.ninja'],
    });
  }

  async findOne(id: number): Promise<Mision> {
    const mision = await this.misionesRepository.findOne({
      where: { id },
      relations: ['ninjasAsignados', 'ninjasAsignados.ninja'],
    });

    if (!mision) {
      throw new NotFoundException(`Misión con ID ${id} no encontrada`);
    }

    return mision;
  }

  async asignarMision(misionId: number, ninjaId: number): Promise<NinjaMision> {
    const mision = await this.misionesRepository.findOne({
      where: { id: misionId }
    });

    const ninja = await this.ninjasRepository.findOne({
      where: { id: ninjaId }
    });

    if (!mision || !ninja) {
      throw new NotFoundException('Misión o Ninja no encontrado');
    }

    // Validar rango del ninja para la misión
    const rangosValidos = {
      'D': ['Genin', 'Chūnin', 'Jōnin'],
      'C': ['Chūnin', 'Jōnin'],
      'B': ['Chūnin', 'Jōnin'],
      'A': ['Jōnin'],
      'S': ['Jōnin']
    };

    const rangoMision = mision.rango as keyof typeof rangosValidos;
    if (!rangosValidos[rangoMision]?.includes(ninja.rango)) {
      throw new BadRequestException(
        `El ninja no tiene el rango suficiente para esta misión. Requerido: ${mision.requisito_rango}, Actual: ${ninja.rango}`
      );
    }

    // Verificar si ya está asignada
    const asignacionExistente = await this.ninjaMisionRepository.findOne({
      where: { ninja_id: ninjaId, mision_id: misionId }
    });

    if (asignacionExistente) {
      throw new BadRequestException('Esta misión ya está asignada a este ninja');
    }

    const asignacion = this.ninjaMisionRepository.create({
      ninja_id: ninjaId,
      mision_id: misionId,
      estado: 'asignada'
    });

    return this.ninjaMisionRepository.save(asignacion);
  }

  async completarMision(misionId: number, ninjaId: number): Promise<NinjaMision> {
    const asignacion = await this.ninjaMisionRepository.findOne({
      where: { 
        ninja_id: ninjaId, 
        mision_id: misionId,
        estado: 'asignada'
      }
    });

    if (!asignacion) {
      throw new NotFoundException('Asignación de misión no encontrada o ya completada');
    }

    asignacion.estado = 'completada';
    asignacion.fecha_completacion = new Date();

    return this.ninjaMisionRepository.save(asignacion);
  }
}