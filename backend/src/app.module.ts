// src/app.module.ts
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

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 3306),
      database: process.env.DB_NAME ?? 'vitahabits',
      username: process.env.DB_USER ?? 'root',
      password: process.env.DB_PASSWORD ?? '',
      ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2' } : undefined,
      extra: {
        allowPublicKeyRetrieval:
          process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === 'true',
      },
      autoLoadEntities: true,
      // Solo en desarrollo (DB_SYNC=true). En producción el esquema se crea con database/schema.sql
      synchronize: process.env.DB_SYNC === 'true',
    }),
    // Límite general: 100 peticiones por minuto desde la misma IP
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
export class AppModule {}