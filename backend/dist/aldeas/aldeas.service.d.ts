import { Repository } from 'typeorm';
import { Aldea } from '../entities/aldea.entity';
export declare class AldeasService {
    private aldeasRepository;
    constructor(aldeasRepository: Repository<Aldea>);
    findAll(): Promise<Aldea[]>;
}
