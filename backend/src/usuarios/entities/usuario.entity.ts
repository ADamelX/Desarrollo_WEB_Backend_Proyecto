// src/usuarios/entities/usuario.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('usuarios') // Nombre de la tabla en MySQL
export class Usuario {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, nullable: false })
  nombre: string;

  @Column({ length: 100, unique: true, nullable: false })
  correo: string;

  // select: false -> la contraseña nunca sale en las consultas normales
  @Column({ length: 100, nullable: false, select: false })
  contrasena: string;

  @Column({ length: 20, default: 'usuario' })
  rol: string; // 'usuario' o 'admin' (permisos)

  // Eliminación lógica: el registro no se borra, solo se marca como inactivo
  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  creadoEn: Date;
}