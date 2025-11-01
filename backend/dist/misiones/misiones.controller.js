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
exports.MisionesController = void 0;
const common_1 = require("@nestjs/common");
const misiones_service_1 = require("./misiones.service");
const create_mision_dto_1 = require("./dto/create-mision.dto");
let MisionesController = class MisionesController {
    constructor(misionesService) {
        this.misionesService = misionesService;
    }
    create(createMisionDto) {
        return this.misionesService.create(createMisionDto);
    }
    findAll() {
        return this.misionesService.findAll();
    }
    findOne(id) {
        return this.misionesService.findOne(+id);
    }
    asignarMision(id, ninjaId) {
        return this.misionesService.asignarMision(+id, +ninjaId);
    }
    completarMision(id, ninjaId) {
        return this.misionesService.completarMision(+id, +ninjaId);
    }
};
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_mision_dto_1.CreateMisionDto]),
    __metadata("design:returntype", void 0)
], MisionesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MisionesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MisionesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(':id/asignar/:ninjaId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('ninjaId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], MisionesController.prototype, "asignarMision", null);
__decorate([
    (0, common_1.Post)(':id/completar/:ninjaId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('ninjaId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], MisionesController.prototype, "completarMision", null);
MisionesController = __decorate([
    (0, common_1.Controller)('misiones'),
    __metadata("design:paramtypes", [misiones_service_1.MisionesService])
], MisionesController);
exports.MisionesController = MisionesController;
//# sourceMappingURL=misiones.controller.js.map