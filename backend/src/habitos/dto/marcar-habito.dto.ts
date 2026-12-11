// src/habitos/dto/marcar-habito.dto.ts
import { Matches } from 'class-validator';

export class MarcarHabitoDto {
  // El frontend manda su fecha local, así el "día" coincide con el del usuario
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'La fecha debe tener el formato AAAA-MM-DD' })
  fecha: string;
}