import { Repository } from 'typeorm';
import { Jutsu } from '../entities/jutsu.entity';
export declare class JutsusService {
    private jutsusRepository;
    constructor(jutsusRepository: Repository<Jutsu>);
    findAll(): Promise<Jutsu[]>;
}
