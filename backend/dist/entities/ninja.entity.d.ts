import { Aldea } from './aldea.entity';
import { Jutsu } from './jutsu.entity';
import { NinjaMision } from './ninja-mision.entity';
export declare class Ninja {
    id: number;
    nombre: string;
    rango: string;
    ataque: number;
    defensa: number;
    chakra: number;
    aldea: Aldea;
    aldea_id: number;
    jutsus: Jutsu[];
    misionesAsignadas: NinjaMision[];
    created_at: Date;
    updated_at: Date;
}
