// src/medicamentos/medicamentos.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicamentosService } from './medicamentos.service.js';
import { MedicamentosController } from './medicamentos.controller.js';
import { Medicamento } from './entities/medicamento.entity.js';
import { TomaMedicamento } from './entities/toma-medicamento.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Medicamento, TomaMedicamento])],
  controllers: [MedicamentosController],
  providers: [MedicamentosService],
  exports: [MedicamentosService],
})
export class MedicamentosModule {}