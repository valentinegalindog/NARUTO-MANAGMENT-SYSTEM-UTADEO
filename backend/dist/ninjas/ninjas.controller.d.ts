import { NinjasService } from './ninjas.service';
import { CreateNinjaDto } from './dto/create-ninja.dto';
export declare class NinjasController {
    private readonly ninjasService;
    constructor(ninjasService: NinjasService);
    create(createNinjaDto: CreateNinjaDto): Promise<import("../entities/ninja.entity").Ninja>;
    findAll(): Promise<import("../entities/ninja.entity").Ninja[]>;
    findOne(id: string): Promise<import("../entities/ninja.entity").Ninja>;
    update(id: string, updateNinjaDto: CreateNinjaDto): Promise<import("../entities/ninja.entity").Ninja>;
    remove(id: string): Promise<void>;
    aprenderJutsu(id: string, jutsuId: string): Promise<import("../entities/ninja.entity").Ninja>;
}
