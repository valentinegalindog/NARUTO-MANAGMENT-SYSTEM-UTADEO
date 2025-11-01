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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Mision = void 0;
const typeorm_1 = require("typeorm");
const ninja_mision_entity_1 = require("./ninja-mision.entity");
let Mision = class Mision {
};
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Mision.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Mision.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: ['D', 'C', 'B', 'A', 'S'] }),
    __metadata("design:type", String)
], Mision.prototype, "rango", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], Mision.prototype, "recompensa", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: ['Genin', 'Chūnin', 'Jōnin'] }),
    __metadata("design:type", String)
], Mision.prototype, "requisito_rango", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Mision.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ninja_mision_entity_1.NinjaMision, ninjaMision => ninjaMision.mision),
    __metadata("design:type", Array)
], Mision.prototype, "ninjasAsignados", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Mision.prototype, "created_at", void 0);
Mision = __decorate([
    (0, typeorm_1.Entity)('misiones')
], Mision);
exports.Mision = Mision;
//# sourceMappingURL=mision.entity.js.map