import { Repository } from 'typeorm';
import { Ninja } from '../entities/ninja.entity';
import { Aldea } from '../entities/aldea.entity';
import { Jutsu } from '../entities/jutsu.entity';
import { CreateNinjaDto } from './dto/create-ninja.dto';
export declare class NinjasService {
    private ninjasRepository;
    private aldeasRepository;
    private jutsusRepository;
    constructor(ninjasRepository: Repository<Ninja>, aldeasRepository: Repository<Aldea>, jutsusRepository: Repository<Jutsu>);
    create(createNinjaDto: CreateNinjaDto): Promise<Ninja>;
    findAll(): Promise<Ninja[]>;
    findOne(id: number): Promise<Ninja>;
    update(id: number, updateNinjaDto: CreateNinjaDto): Promise<Ninja>;
    remove(id: number): Promise<void>;
    aprenderJutsu(ninjaId: number, jutsuId: number): Promise<Ninja>;
}
