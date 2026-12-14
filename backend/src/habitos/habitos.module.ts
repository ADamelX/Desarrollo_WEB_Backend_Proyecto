// src/habitos/habitos.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HabitosService } from './habitos.service.js';
import { HabitosController } from './habitos.controller.js';
import { Habito } from './entities/habito.entity.js';
import { RegistroHabito } from './entities/registro-habito.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Habito, RegistroHabito])],
  controllers: [HabitosController],
  providers: [HabitosService],
  exports: [HabitosService],   // ← nueva
})
export class HabitosModule {}