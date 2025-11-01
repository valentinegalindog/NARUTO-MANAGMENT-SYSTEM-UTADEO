import { Repository } from 'typeorm';
import { Mision } from '../entities/mision.entity';
import { Ninja } from '../entities/ninja.entity';
import { NinjaMision } from '../entities/ninja-mision.entity';
import { CreateMisionDto } from './dto/create-mision.dto';
export declare class MisionesService {
    private misionesRepository;
    private ninjasRepository;
    private ninjaMisionRepository;
    constructor(misionesRepository: Repository<Mision>, ninjasRepository: Repository<Ninja>, ninjaMisionRepository: Repository<NinjaMision>);
    create(createMisionDto: CreateMisionDto): Promise<Mision>;
    findAll(): Promise<Mision[]>;
    findOne(id: number): Promise<Mision>;
    asignarMision(misionId: number, ninjaId: number): Promise<NinjaMision>;
    completarMision(misionId: number, ninjaId: number): Promise<NinjaMision>;
}
