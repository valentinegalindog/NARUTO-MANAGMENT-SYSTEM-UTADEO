import { NinjaMision } from './ninja-mision.entity';
export declare class Mision {
    id: number;
    nombre: string;
    rango: string;
    recompensa: number;
    requisito_rango: string;
    descripcion: string;
    ninjasAsignados: NinjaMision[];
    created_at: Date;
}
