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
exports.NinjasService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const ninja_entity_1 = require("../entities/ninja.entity");
const aldea_entity_1 = require("../entities/aldea.entity");
const jutsu_entity_1 = require("../entities/jutsu.entity");
let NinjasService = class NinjasService {
    constructor(ninjasRepository, aldeasRepository, jutsusRepository) {
        this.ninjasRepository = ninjasRepository;
        this.aldeasRepository = aldeasRepository;
        this.jutsusRepository = jutsusRepository;
    }
    async create(createNinjaDto) {
        const aldea = await this.aldeasRepository.findOne({
            where: { id: createNinjaDto.aldea_id }
        });
        if (!aldea) {
            throw new common_1.NotFoundException('Aldea no encontrada');
        }
        const ninja = this.ninjasRepository.create({
            ...createNinjaDto,
            aldea,
        });
        if (createNinjaDto.jutsu_ids && createNinjaDto.jutsu_ids.length > 0) {
            const jutsus = await this.jutsusRepository.findByIds(createNinjaDto.jutsu_ids);
            ninja.jutsus = jutsus;
        }
        return this.ninjasRepository.save(ninja);
    }
    async findAll() {
        return this.ninjasRepository.find({
            relations: ['aldea', 'jutsus', 'misionesAsignadas', 'misionesAsignadas.mision'],
        });
    }
    async findOne(id) {
        const ninja = await this.ninjasRepository.findOne({
            where: { id },
            relations: ['aldea', 'jutsus', 'misionesAsignadas', 'misionesAsignadas.mision'],
        });
        if (!ninja) {
            throw new common_1.NotFoundException(`Ninja con ID ${id} no encontrado`);
        }
        return ninja;
    }
    async update(id, updateNinjaDto) {
        const ninja = await this.findOne(id);
        Object.assign(ninja, updateNinjaDto);
        if (updateNinjaDto.aldea_id) {
            const aldea = await this.aldeasRepository.findOne({
                where: { id: updateNinjaDto.aldea_id }
            });
            if (aldea) {
                ninja.aldea = aldea;
            }
        }
        return this.ninjasRepository.save(ninja);
    }
    async remove(id) {
        const ninja = await this.findOne(id);
        await this.ninjasRepository.remove(ninja);
    }
    async aprenderJutsu(ninjaId, jutsuId) {
        const ninja = await this.ninjasRepository.findOne({
            where: { id: ninjaId },
            relations: ['jutsus'],
        });
        const jutsu = await this.jutsusRepository.findOne({
            where: { id: jutsuId },
        });
        if (!ninja || !jutsu) {
            throw new common_1.NotFoundException('Ninja o Jutsu no encontrado');
        }
        const yaConoce = ninja.jutsus.some(j => j.id === jutsuId);
        if (!yaConoce) {
            ninja.jutsus.push(jutsu);
            return this.ninjasRepository.save(ninja);
        }
        return ninja;
    }
};
NinjasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(ninja_entity_1.Ninja)),
    __param(1, (0, typeorm_1.InjectRepository)(aldea_entity_1.Aldea)),
    __param(2, (0, typeorm_1.InjectRepository)(jutsu_entity_1.Jutsu)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], NinjasService);
exports.NinjasService = NinjasService;
//# sourceMappingURL=ninjas.service.js.map