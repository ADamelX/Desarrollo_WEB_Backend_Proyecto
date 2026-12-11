// src/habitos/entities/habito.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import type { Relation } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';
import { RegistroHabito } from './registro-habito.entity.js';

@Entity('habitos')
export class Habito {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 60, nullable: false })
  nombre: string;

  // Clave del catálogo ("agua", "correr"...). Null si el hábito es personalizado
  @Column({ type: 'varchar', length: 30, nullable: true })
  clave: string | null;

  @Column({ default: false })
  esPersonalizado: boolean;

  @Column({ nullable: false })
  meta: number;

  @Column({ default: 0 })
  racha: number;

  @Column({ default: 0 })
  mejorRacha: number;

  @Column({ type: 'date', nullable: true })
  ultimaFechaCompletado: string | null;

  // Eliminación lógica: el registro no se borra, solo se marca como inactivo
  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  creadoEn: Date;

  // Muchos hábitos pertenecen a un usuario
  @ManyToOne(() => Usuario, { nullable: false })
  usuario: Relation<Usuario>;

  // Un hábito tiene muchos registros (uno por cada vez que se marca)
  @OneToMany(() => RegistroHabito, (registro) => registro.habito)
  registros: Relation<RegistroHabito[]>;
}