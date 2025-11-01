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
exports.NinjaMision = void 0;
const typeorm_1 = require("typeorm");
const ninja_entity_1 = require("./ninja.entity");
const mision_entity_1 = require("./mision.entity");
let NinjaMision = class NinjaMision {
};
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], NinjaMision.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ninja_entity_1.Ninja, ninja => ninja.misionesAsignadas),
    __metadata("design:type", ninja_entity_1.Ninja)
], NinjaMision.prototype, "ninja", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], NinjaMision.prototype, "ninja_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => mision_entity_1.Mision, mision => mision.ninjasAsignados),
    __metadata("design:type", mision_entity_1.Mision)
], NinjaMision.prototype, "mision", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], NinjaMision.prototype, "mision_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], NinjaMision.prototype, "fecha_asignacion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], NinjaMision.prototype, "fecha_completacion", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['asignada', 'completada', 'fallida'],
        default: 'asignada'
    }),
    __metadata("design:type", String)
], NinjaMision.prototype, "estado", void 0);
NinjaMision = __decorate([
    (0, typeorm_1.Entity)('ninja_misiones'),
    (0, typeorm_1.Unique)(['ninja_id', 'mision_id'])
], NinjaMision);
exports.NinjaMision = NinjaMision;
//# sourceMappingURL=ninja-mision.entity.js.map