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
exports.AldeasController = void 0;
const common_1 = require("@nestjs/common");
const aldeas_service_1 = require("./aldeas.service");
let AldeasController = class AldeasController {
    constructor(aldeasService) {
        this.aldeasService = aldeasService;
    }
    findAll() {
        return this.aldeasService.findAll();
    }
};
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AldeasController.prototype, "findAll", null);
AldeasController = __decorate([
    (0, common_1.Controller)('aldeas'),
    __metadata("design:paramtypes", [aldeas_service_1.AldeasService])
], AldeasController);
exports.AldeasController = AldeasController;
//# sourceMappingURL=aldeas.controller.js.map