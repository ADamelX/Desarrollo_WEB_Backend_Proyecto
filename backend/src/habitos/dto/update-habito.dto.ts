// src/habitos/dto/update-habito.dto.ts
import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateHabitoDto } from './create-habito.dto.js';

// Se puede cambiar el nombre y la meta (no la clave)
export class UpdateHabitoDto extends PartialType(
  OmitType(CreateHabitoDto, ['clave'] as const)
) {}