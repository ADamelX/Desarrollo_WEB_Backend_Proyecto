// src/reportes/dto/fecha-query.dto.ts
import { Matches } from 'class-validator';

// Parámetro ?fecha=AAAA-MM-DD que manda el frontend (su fecha local)
export class FechaQueryDto {
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'La fecha debe tener el formato AAAA-MM-DD' })
  fecha: string;
}