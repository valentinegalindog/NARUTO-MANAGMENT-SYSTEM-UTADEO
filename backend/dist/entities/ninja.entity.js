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
exports.Ninja = void 0;
const typeorm_1 = require("typeorm");
const aldea_entity_1 = require("./aldea.entity");
const jutsu_entity_1 = require("./jutsu.entity");
const ninja_mision_entity_1 = require("./ninja-mision.entity");
let Ninja = class Ninja {
};
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Ninja.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Ninja.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: ['Genin', 'Chūnin', 'Jōnin'] }),
    __metadata("design:type", String)
], Ninja.prototype, "rango", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Ninja.prototype, "ataque", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Ninja.prototype, "defensa", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Ninja.prototype, "chakra", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => aldea_entity_1.Aldea, aldea => aldea.ninjas),
    __metadata("design:type", aldea_entity_1.Aldea)
], Ninja.prototype, "aldea", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Ninja.prototype, "aldea_id", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => jutsu_entity_1.Jutsu, jutsu => jutsu.ninjas),
    (0, typeorm_1.JoinTable)({
        name: 'ninja_jutsus',
        joinColumn: { name: 'ninja_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'jutsu_id', referencedColumnName: 'id' }
    }),
    __metadata("design:type", Array)
], Ninja.prototype, "jutsus", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ninja_mision_entity_1.NinjaMision, ninjaMision => ninjaMision.ninja),
    __metadata("design:type", Array)
], Ninja.prototype, "misionesAsignadas", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Ninja.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Ninja.prototype, "updated_at", void 0);
Ninja = __decorate([
    (0, typeorm_1.Entity)('ninjas')
], Ninja);
exports.Ninja = Ninja;
//# sourceMappingURL=ninja.entity.js.map