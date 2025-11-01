"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MisionesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const mision_entity_1 = require("../entities/mision.entity");
const ninja_entity_1 = require("../entities/ninja.entity");
const ninja_mision_entity_1 = require("../entities/ninja-mision.entity");
let MisionesService = class MisionesService {
    constructor(misionesRepository, ninjasRepository, ninjaMisionRepository) {
        this.misionesRepository = misionesRepository;
        this.ninjasRepository = ninjasRepository;
        this.ninjaMisionRepository = ninjaMisionRepository;
    }
    async create(createMisionDto) {
        const mision = this.misionesRepository.create(createMisionDto);
        return this.misionesRepository.save(mision);
    }
    async findAll() {
        return this.misionesRepository.find({
            relations: ['ninjasAsignados', 'ninjasAsignados.ninja'],
        });
    }
    async findOne(id) {
        const mision = await this.misionesRepository.findOne({
            where: { id },
            relations: ['ninjasAsignados', 'ninjasAsignados.ninja'],
        });
        if (!mision) {
            throw new common_1.NotFoundException(`Misión con ID ${id} no encontrada`);
        }
        return mision;
    }
    async asignarMision(misionId, ninjaId) {
        const mision = await this.misionesRepository.findOne({
            where: { id: misionId }
        });
        const ninja = await this.ninjasRepository.findOne({
            where: { id: ninjaId }
        });
        if (!mision || !ninja) {
            throw new common_1.NotFoundException('Misión o Ninja no encontrado');
        }
        const rangosValidos = {
            'D': ['Genin', 'Chūnin', 'Jōnin'],
            'C': ['Chūnin', 'Jōnin'],
            'B': ['Chūnin', 'Jōnin'],
            'A': ['Jōnin'],
            'S': ['Jōnin']
        };
        const rangoMision = mision.rango;
        if (!rangosValidos[rangoMision]?.includes(ninja.rango)) {
            throw new common_1.BadRequestException(`El ninja no tiene el rango suficiente para esta misión. Requerido: ${mision.requisito_rango}, Actual: ${ninja.rango}`);
        }
        const asignacionExistente = await this.ninjaMisionRepository.findOne({
            where: { ninja_id: ninjaId, mision_id: misionId }
        });
        if (asignacionExistente) {
            throw new common_1.BadRequestException('Esta misión ya está asignada a este ninja');
        }
        const asignacion = this.ninjaMisionRepository.create({
            ninja_id: ninjaId,
            mision_id: misionId,
            estado: 'asignada'
        });
        return this.ninjaMisionRepository.save(asignacion);
    }
    async completarMision(misionId, ninjaId) {
        const asignacion = await this.ninjaMisionRepository.findOne({
            where: {
                ninja_id: ninjaId,
                mision_id: misionId,
                estado: 'asignada'
            }
        });
        if (!asignacion) {
            throw new common_1.NotFoundException('Asignación de misión no encontrada o ya completada');
        }
        asignacion.estado = 'completada';
        asignacion.fecha_completacion = new Date();
        return this.ninjaMisionRepository.save(asignacion);
    }
};
MisionesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(mision_entity_1.Mision)),
    __param(1, (0, typeorm_1.InjectRepository)(ninja_entity_1.Ninja)),
    __param(2, (0, typeorm_1.InjectRepository)(ninja_mision_entity_1.NinjaMision)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], MisionesService);
exports.MisionesService = MisionesService;
//# sourceMappingURL=misiones.service.js.map