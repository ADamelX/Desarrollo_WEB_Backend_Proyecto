var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { UsuariosModule } from './usuarios/usuarios.module.js';
import { AuthModule } from './auth/auth.module.js';
import { SesionesModule } from './auth/sesiones.module.js';
import { LogsModule } from './logs/logs.module.js';
import { HabitosModule } from './habitos/habitos.module.js';
import { MedicamentosModule } from './medicamentos/medicamentos.module.js';
import { ReportesModule } from './reportes/reportes.module.js';
let AppModule = class AppModule {
};
AppModule = __decorate([
    Module({
        imports: [
            TypeOrmModule.forRoot({
                type: 'mysql',
                host: process.env.DB_HOST ?? 'localhost',
                port: Number(process.env.DB_PORT ?? 3306),
                database: process.env.DB_NAME ?? 'vitahabits',
                username: process.env.DB_USER ?? 'root',
                password: process.env.DB_PASSWORD ?? '',
                ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2' } : undefined,
                autoLoadEntities: true,
                synchronize: process.env.DB_SYNC === 'true',
            }),
            ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
            SesionesModule,
            UsuariosModule,
            AuthModule,
            LogsModule,
            HabitosModule,
            MedicamentosModule,
            ReportesModule,
        ],
        controllers: [],
        providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map