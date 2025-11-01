"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const ninjas_module_1 = require("./ninjas/ninjas.module");
const misiones_module_1 = require("./misiones/misiones.module");
const aldeas_module_1 = require("./aldeas/aldeas.module");
const jutsus_module_1 = require("./jutsus/jutsus.module");
const reportes_module_1 = require("./reportes/reportes.module");
let AppModule = class AppModule {
};
AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot(),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: process.env.DB_HOST || 'localhost',
                port: parseInt(process.env.DB_PORT) || 5432,
                username: process.env.DB_USERNAME || 'ninja',
                password: process.env.DB_PASSWORD || 'chakra123',
                database: process.env.DB_DATABASE || 'naruto_db',
                entities: [__dirname + '/**/*.entity{.ts,.js}'],
                synchronize: false,
                logging: true,
                retryDelay: 3000,
                retryAttempts: 3
            }),
            ninjas_module_1.NinjasModule,
            misiones_module_1.MisionesModule,
            aldeas_module_1.AldeasModule,
            jutsus_module_1.JutsusModule,
            reportes_module_1.ReportesModule,
        ],
    })
], AppModule);
exports.AppModule = AppModule;
//# sourceMappingURL=app.module.js.map