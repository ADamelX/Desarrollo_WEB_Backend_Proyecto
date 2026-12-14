// src/reportes/reportes.module.ts
import { Module } from '@nestjs/common';
import { ReportesService } from './reportes.service.js';
import { ReportesController } from './reportes.controller.js';
import { HabitosModule } from '../habitos/habitos.module.js';
import { MedicamentosModule } from '../medicamentos/medicamentos.module.js';

@Module({
  imports: [HabitosModule, MedicamentosModule], // para poder usar sus servicios
  controllers: [ReportesController],
  providers: [ReportesService],
})
export class ReportesModule {}