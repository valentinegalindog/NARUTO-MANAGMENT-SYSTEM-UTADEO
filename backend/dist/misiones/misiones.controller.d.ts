import { MisionesService } from './misiones.service';
import { CreateMisionDto } from './dto/create-mision.dto';
export declare class MisionesController {
    private readonly misionesService;
    constructor(misionesService: MisionesService);
    create(createMisionDto: CreateMisionDto): Promise<import("../entities/mision.entity").Mision>;
    findAll(): Promise<import("../entities/mision.entity").Mision[]>;
    findOne(id: string): Promise<import("../entities/mision.entity").Mision>;
    asignarMision(id: string, ninjaId: string): Promise<import("../entities/ninja-mision.entity").NinjaMision>;
    completarMision(id: string, ninjaId: string): Promise<import("../entities/ninja-mision.entity").NinjaMision>;
}
