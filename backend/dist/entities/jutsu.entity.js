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
exports.Jutsu = void 0;
const typeorm_1 = require("typeorm");
const ninja_entity_1 = require("./ninja.entity");
let Jutsu = class Jutsu {
};
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Jutsu.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], Jutsu.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Jutsu.prototype, "tipo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Jutsu.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => ninja_entity_1.Ninja, ninja => ninja.jutsus),
    (0, typeorm_1.JoinTable)({
        name: 'ninja_jutsus',
        joinColumn: { name: 'jutsu_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'ninja_id', referencedColumnName: 'id' }
    }),
    __metadata("design:type", Array)
], Jutsu.prototype, "ninjas", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Jutsu.prototype, "created_at", void 0);
Jutsu = __decorate([
    (0, typeorm_1.Entity)('jutsus')
], Jutsu);
exports.Jutsu = Jutsu;
//# sourceMappingURL=jutsu.entity.js.map