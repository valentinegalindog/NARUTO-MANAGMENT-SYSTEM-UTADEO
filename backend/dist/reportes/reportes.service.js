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
exports.ReportesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const ninja_entity_1 = require("../entities/ninja.entity");
const mision_entity_1 = require("../entities/mision.entity");
let ReportesService = class ReportesService {
    constructor(ninjasRepository, misionesRepository) {
        this.ninjasRepository = ninjasRepository;
        this.misionesRepository = misionesRepository;
    }
    async generarReporteNinjas() {
        const ninjas = await this.ninjasRepository.find({
            relations: ['aldea', 'jutsus', 'misionesAsignadas'],
        });
        return {
            fechaGeneracion: new Date().toISOString(),
            totalNinjas: ninjas.length,
            ninjasPorRango: this.contarPorRango(ninjas),
            datos: ninjas.map(ninja => ({
                id: ninja.id,
                nombre: ninja.nombre,
                rango: ninja.rango,
                aldea: ninja.aldea?.nombre,
                estadisticas: {
                    ataque: ninja.ataque,
                    defensa: ninja.defensa,
                    chakra: ninja.chakra,
                },
                totalJutsus: ninja.jutsus?.length || 0,
                jutsus: ninja.jutsus?.map(j => j.nombre),
                misionesCompletadas: ninja.misionesAsignadas?.filter(m => m.estado === 'completada').length || 0,
            })),
        };
    }
    async generarReporteMisiones() {
        const misiones = await this.misionesRepository.find({
            relations: ['ninjasAsignados', 'ninjasAsignados.ninja'],
        });
        return {
            fechaGeneracion: new Date().toISOString(),
            totalMisiones: misiones.length,
            misionesPorRango: this.contarMisionesPorRango(misiones),
            datos: misiones.map(mision => ({
                id: mision.id,
                nombre: mision.nombre,
                rango: mision.rango,
                recompensa: mision.recompensa,
                requisito_rango: mision.requisito_rango,
                descripcion: mision.descripcion,
                totalAsignaciones: mision.ninjasAsignados?.length || 0,
                completadas: mision.ninjasAsignados?.filter(na => na.estado === 'completada').length || 0,
                ninjasAsignados: mision.ninjasAsignados?.map(na => ({
                    ninja: na.ninja?.nombre,
                    estado: na.estado,
                    fecha_asignacion: na.fecha_asignacion,
                })),
            })),
        };
    }
    contarPorRango(ninjas) {
        return ninjas.reduce((acc, ninja) => {
            acc[ninja.rango] = (acc[ninja.rango] || 0) + 1;
            return acc;
        }, {});
    }
    contarMisionesPorRango(misiones) {
        return misiones.reduce((acc, mision) => {
            acc[mision.rango] = (acc[mision.rango] || 0) + 1;
            return acc;
        }, {});
    }
};
ReportesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(ninja_entity_1.Ninja)),
    __param(1, (0, typeorm_1.InjectRepository)(mision_entity_1.Mision)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ReportesService);
exports.ReportesService = ReportesService;
//# sourceMappingURL=reportes.service.js.map