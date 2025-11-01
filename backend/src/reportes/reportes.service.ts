import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ninja } from '../entities/ninja.entity';
import { Mision } from '../entities/mision.entity';

@Injectable()
export class ReportesService {
  constructor(
    @InjectRepository(Ninja)
    private ninjasRepository: Repository<Ninja>,
    @InjectRepository(Mision)
    private misionesRepository: Repository<Mision>,
  ) {}

  async generarReporteNinjas() {
    const ninjas = await this.ninjasRepository.find({
      relations: ['aldea', 'jutsus', 'misionesAsignadas'],
    });

    return {
      fechaGeneracion: new Date().toISOString(),
      totalNinjas: ninjas.length,
      ninjasPorRango: this.contarPorRango(ninjas),
      datos: ninjas.map(ninja => ({
        id: ninja.id,
        nombre: ninja.nombre,
        rango: ninja.rango,
        aldea: ninja.aldea?.nombre,
        estadisticas: {
          ataque: ninja.ataque,
          defensa: ninja.defensa,
          chakra: ninja.chakra,
        },
        totalJutsus: ninja.jutsus?.length || 0,
        jutsus: ninja.jutsus?.map(j => j.nombre),
        misionesCompletadas: ninja.misionesAsignadas?.filter(m => m.estado === 'completada').length || 0,
      })),
    };
  }

  async generarReporteMisiones() {
    const misiones = await this.misionesRepository.find({
      relations: ['ninjasAsignados', 'ninjasAsignados.ninja'],
    });

    return {
      fechaGeneracion: new Date().toISOString(),
      totalMisiones: misiones.length,
      misionesPorRango: this.contarMisionesPorRango(misiones),
      datos: misiones.map(mision => ({
        id: mision.id,
        nombre: mision.nombre,
        rango: mision.rango,
        recompensa: mision.recompensa,
        requisito_rango: mision.requisito_rango,
        descripcion: mision.descripcion,
        totalAsignaciones: mision.ninjasAsignados?.length || 0,
        completadas: mision.ninjasAsignados?.filter(na => na.estado === 'completada').length || 0,
        ninjasAsignados: mision.ninjasAsignados?.map(na => ({
          ninja: na.ninja?.nombre,
          estado: na.estado,
          fecha_asignacion: na.fecha_asignacion,
        })),
      })),
    };
  }

  private contarPorRango(ninjas: Ninja[]) {
    return ninjas.reduce((acc, ninja) => {
      acc[ninja.rango] = (acc[ninja.rango] || 0) + 1;
      return acc;
    }, {});
  }

  private contarMisionesPorRango(misiones: Mision[]) {
    return misiones.reduce((acc, mision) => {
      acc[mision.rango] = (acc[mision.rango] || 0) + 1;
      return acc;
    }, {});
  }
}