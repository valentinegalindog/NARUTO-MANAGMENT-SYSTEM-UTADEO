"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MisionesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const misiones_controller_1 = require("./misiones.controller");
const misiones_service_1 = require("./misiones.service");
const mision_entity_1 = require("../entities/mision.entity");
const ninja_entity_1 = require("../entities/ninja.entity");
const ninja_mision_entity_1 = require("../entities/ninja-mision.entity");
let MisionesModule = class MisionesModule {
};
MisionesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([mision_entity_1.Mision, ninja_entity_1.Ninja, ninja_mision_entity_1.NinjaMision])],
        controllers: [misiones_controller_1.MisionesController],
        providers: [misiones_service_1.MisionesService],
        exports: [misiones_service_1.MisionesService],
    })
], MisionesModule);
exports.MisionesModule = MisionesModule;
//# sourceMappingURL=misiones.module.js.map