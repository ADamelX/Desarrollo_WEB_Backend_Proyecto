// src/auth/dto/restablecer.dto.ts
import { PickType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateUsuarioDto } from '../../usuarios/dto/create-usuario.dto.js';

export class RestablecerDto extends PickType(CreateUsuarioDto, ['contrasena'] as const) {
  @IsString()
  @IsNotEmpty({ message: 'Falta el token' })
  token: string;
}