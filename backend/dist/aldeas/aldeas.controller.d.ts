import { AldeasService } from './aldeas.service';
export declare class AldeasController {
    private readonly aldeasService;
    constructor(aldeasService: AldeasService);
    findAll(): Promise<import("../entities/aldea.entity").Aldea[]>;
}
