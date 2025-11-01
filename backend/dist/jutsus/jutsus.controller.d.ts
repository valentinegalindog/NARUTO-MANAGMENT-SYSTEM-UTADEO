import { JutsusService } from './jutsus.service';
export declare class JutsusController {
    private readonly jutsusService;
    constructor(jutsusService: JutsusService);
    findAll(): Promise<import("../entities/jutsu.entity").Jutsu[]>;
}
