// src/medicamentos/entities/toma-medicamento.entity.ts
import { Entity, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne } from 'typeorm';
import type { Relation } from 'typeorm';
import { Medicamento } from './medicamento.entity.js';

@Entity('tomas_medicamento')
export class TomaMedicamento {

  @PrimaryGeneratedColumn()
  id: number;

  // Fecha y hora exactas en que se tomó (automática)
  @CreateDateColumn()
  fechaHora: Date;

  @ManyToOne(() => Medicamento, (medicamento) => medicamento.tomas, { nullable: false })
  medicamento: Relation<Medicamento>;
}