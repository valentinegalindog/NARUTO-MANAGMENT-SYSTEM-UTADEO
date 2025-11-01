import { Repository } from 'typeorm';
import { Ninja } from '../entities/ninja.entity';
import { Mision } from '../entities/mision.entity';
export declare class ReportesService {
    private ninjasRepository;
    private misionesRepository;
    constructor(ninjasRepository: Repository<Ninja>, misionesRepository: Repository<Mision>);
    generarReporteNinjas(): Promise<{
        fechaGeneracion: string;
        totalNinjas: number;
        ninjasPorRango: {};
        datos: {
            id: number;
            nombre: string;
            rango: string;
            aldea: string;
            estadisticas: {
                ataque: number;
                defensa: number;
                chakra: number;
            };
            totalJutsus: number;
            jutsus: string[];
            misionesCompletadas: number;
        }[];
    }>;
    generarReporteMisiones(): Promise<{
        fechaGeneracion: string;
        totalMisiones: number;
        misionesPorRango: {};
        datos: {
            id: number;
            nombre: string;
            rango: string;
            recompensa: number;
            requisito_rango: string;
            descripcion: string;
            totalAsignaciones: number;
            completadas: number;
            ninjasAsignados: {
                ninja: string;
                estado: string;
                fecha_asignacion: Date;
            }[];
        }[];
    }>;
    private contarPorRango;
    private contarMisionesPorRango;
}
