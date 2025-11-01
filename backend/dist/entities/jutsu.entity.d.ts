import { Ninja } from './ninja.entity';
export declare class Jutsu {
    id: number;
    nombre: string;
    tipo: string;
    descripcion: string;
    ninjas: Ninja[];
    created_at: Date;
}
