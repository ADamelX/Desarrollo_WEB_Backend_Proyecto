// src/auth/dto/login.dto.ts
import { PickType } from '@nestjs/mapped-types';
import { CreateUsuarioDto } from '../../usuarios/dto/create-usuario.dto.js';

// Toma solo correo y contraseña, con sus validaciones
export class LoginDto extends PickType(CreateUsuarioDto, ['correo', 'contrasena'] as const) {}