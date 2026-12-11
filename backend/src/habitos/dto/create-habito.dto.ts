// src/habitos/dto/create-habito.dto.ts
import { IsString, IsNotEmpty, IsInt, Min, Max, Length, IsOptional } from 'class-validator';

export class CreateHabitoDto {
  @IsString({ message: 'El nombre debe ser una cadena' })
  @IsNotEmpty({ message: 'El nombre no puede ir vacio' })
  @Length(2, 60, { message: 'El nombre debe tener entre 2 y 60 caracteres' })
  nombre: string;

  @IsInt({ message: 'La meta debe ser un número entero' })
  @Min(1, { message: 'La meta mínima es 1' })
  @Max(50, { message: 'La meta máxima es 50' })
  meta: number;

  // Solo para los hábitos del catálogo (agua, correr...). Si no viene, es personalizado
  @IsOptional()
  @IsString({ message: 'La clave debe ser una cadena' })
  @Length(2, 30, { message: 'La clave debe tener entre 2 y 30 caracteres' })
  clave?: string;
}