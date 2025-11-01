"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JutsusModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const jutsus_controller_1 = require("./jutsus.controller");
const jutsus_service_1 = require("./jutsus.service");
const jutsu_entity_1 = require("../entities/jutsu.entity");
let JutsusModule = class JutsusModule {
};
JutsusModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([jutsu_entity_1.Jutsu])],
        controllers: [jutsus_controller_1.JutsusController],
        providers: [jutsus_service_1.JutsusService],
    })
], JutsusModule);
exports.JutsusModule = JutsusModule;
//# sourceMappingURL=jutsus.module.js.map