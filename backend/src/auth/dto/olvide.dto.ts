// src/auth/dto/olvide.dto.ts
import { PickType } from '@nestjs/swagger';
import { CreateUsuarioDto } from '../../usuarios/dto/create-usuario.dto.js';

// Solo necesita el correo (reutiliza sus validaciones)
export class OlvideDto extends PickType(CreateUsuarioDto, ['correo'] as const) {}