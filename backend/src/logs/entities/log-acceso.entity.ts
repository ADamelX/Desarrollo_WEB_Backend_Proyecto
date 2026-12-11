// src/logs/entities/log-acceso.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('logs_acceso')
export class LogAcceso {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  correo: string;

  // Puede ser null si alguien intentó entrar con un correo que no existe
  @Column({ type: 'int', nullable: true })
  usuarioId: number | null;

  // 'ingreso', 'salida', 'intento_fallido' o 'bloqueo'
  @Column({ length: 20 })
  evento: string;

  @Column({ length: 60 })
  ip: string;

  @Column({ length: 255 })
  navegador: string;

  // Fecha y hora automáticas
  @CreateDateColumn()
  fecha: Date;
}