// src/auth/sesiones.module.ts
import { Global, Module } from '@nestjs/common';
import { SesionesService } from './sesiones.service.js';

@Global() // disponible en toda la aplicación sin importarlo en cada módulo
@Module({
  providers: [SesionesService],
  exports: [SesionesService],
})
export class SesionesModule {}