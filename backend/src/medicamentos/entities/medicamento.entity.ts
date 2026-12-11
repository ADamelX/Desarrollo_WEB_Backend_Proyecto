// src/medicamentos/entities/medicamento.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import type { Relation } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';
import { TomaMedicamento } from './toma-medicamento.entity.js';
 
@Entity('medicamentos')
export class Medicamento {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, nullable: false })
  nombre: string;

  @Column({ length: 50, default: '' })
  marca: string;

  @Column({ nullable: false })
  frecuenciaHoras: number;

  // Hora del recordatorio, por ejemplo "08:00"
  @Column({ length: 5, nullable: false })
  horaRecordatorio: string;

  @Column({ nullable: false })
  pastillasTotales: number;

  @Column({ nullable: false })
  pastillasRestantes: number;

  @Column({ type: 'date', nullable: false })
  fechaInicio: string;

  @Column({ type: 'date', nullable: false })
  fechaFin: string;

  // Eliminación lógica
  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  creadoEn: Date;

  @ManyToOne(() => Usuario, { nullable: false })
  usuario: Relation<Usuario>;

  // Un medicamento tiene muchas tomas
  @OneToMany(() => TomaMedicamento, (toma) => toma.medicamento)
  tomas: Relation<TomaMedicamento[]>;
}