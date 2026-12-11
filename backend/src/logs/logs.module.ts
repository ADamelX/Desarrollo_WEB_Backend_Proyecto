// src/logs/logs.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LogsService } from './logs.service.js';
import { LogsController } from './logs.controller.js';
import { LogAcceso } from './entities/log-acceso.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([LogAcceso])], // crea el repositorio de la tabla
  controllers: [LogsController],
  providers: [LogsService],
  exports: [LogsService], // para que el módulo de Auth pueda usarlo
})
export class LogsModule {}