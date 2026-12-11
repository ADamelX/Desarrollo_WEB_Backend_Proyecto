// src/habitos/entities/registro-habito.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne } from 'typeorm';
import type { Relation } from 'typeorm';
import { Habito } from './habito.entity.js';

@Entity('registros_habito')
export class RegistroHabito {

  @PrimaryGeneratedColumn()
  id: number;

  // Día en que se marcó (AAAA-MM-DD)
  @Column({ type: 'date', nullable: false })
  fecha: string;

  @CreateDateColumn()
  creadoEn: Date;

  @ManyToOne(() => Habito, (habito) => habito.registros, { nullable: false })
  habito: Relation<Habito>;
}