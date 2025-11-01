import { Ninja } from './ninja.entity';
import { Mision } from './mision.entity';
export declare class NinjaMision {
    id: number;
    ninja: Ninja;
    ninja_id: number;
    mision: Mision;
    mision_id: number;
    fecha_asignacion: Date;
    fecha_completacion: Date;
    estado: string;
}
