"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NinjasModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const ninjas_controller_1 = require("./ninjas.controller");
const ninjas_service_1 = require("./ninjas.service");
const ninja_entity_1 = require("../entities/ninja.entity");
const aldea_entity_1 = require("../entities/aldea.entity");
const jutsu_entity_1 = require("../entities/jutsu.entity");
let NinjasModule = class NinjasModule {
};
NinjasModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([ninja_entity_1.Ninja, aldea_entity_1.Aldea, jutsu_entity_1.Jutsu])],
        controllers: [ninjas_controller_1.NinjasController],
        providers: [ninjas_service_1.NinjasService],
        exports: [ninjas_service_1.NinjasService],
    })
], NinjasModule);
exports.NinjasModule = NinjasModule;
//# sourceMappingURL=ninjas.module.js.map