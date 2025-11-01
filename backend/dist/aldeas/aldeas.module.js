"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AldeasModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const aldeas_controller_1 = require("./aldeas.controller");
const aldeas_service_1 = require("./aldeas.service");
const aldea_entity_1 = require("../entities/aldea.entity");
let AldeasModule = class AldeasModule {
};
AldeasModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([aldea_entity_1.Aldea])],
        controllers: [aldeas_controller_1.AldeasController],
        providers: [aldeas_service_1.AldeasService],
    })
], AldeasModule);
exports.AldeasModule = AldeasModule;
//# sourceMappingURL=aldeas.module.js.map