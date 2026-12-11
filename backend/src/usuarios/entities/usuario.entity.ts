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

  // Control de intentos de inicio de sesión
  @Column({ default: 0 })
  intentosFallidos: number;

  @Column({ type: 'datetime', nullable: true })
  bloqueadoHasta: Date | null;
  
    // Recuperación de contraseña (se guarda el hash del token, no el token)
  @Column({ type: 'varchar', length: 64, nullable: true, select: false })
  tokenRecuperacion: string | null;

  @Column({ type: 'datetime', nullable: true, select: false })
  tokenExpira: Date | null;

  // Eliminación lógica: el registro no se borra, solo se marca como inactivo
  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  creadoEn: Date;
  

}