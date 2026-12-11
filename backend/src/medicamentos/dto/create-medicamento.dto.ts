// src/medicamentos/dto/create-medicamento.dto.ts
import { IsString, IsNotEmpty, IsInt, IsIn, IsOptional, Length, MaxLength, Min, Max, Matches } from 'class-validator';

export class CreateMedicamentoDto {
  @IsString({ message: 'El nombre debe ser una cadena' })
  @IsNotEmpty({ message: 'El nombre no puede ir vacio' })
  @Length(2, 50, { message: 'El nombre debe tener entre 2 y 50 caracteres' })
  nombre: string;

  @IsOptional()
  @IsString({ message: 'La marca debe ser una cadena' })
  @MaxLength(50, { message: 'La marca no debe pasar de 50 caracteres' })
  marca?: string;

  @IsIn([24, 12, 8, 6], { message: 'La frecuencia debe ser 24, 12, 8 o 6 horas' })
  frecuenciaHoras: number;

  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, { message: 'La hora debe tener el formato HH:MM' })
  horaRecordatorio: string;

  @IsInt({ message: 'La cantidad de pastillas debe ser un número entero' })
  @Min(1, { message: 'Debe haber al menos 1 pastilla' })
  @Max(500, { message: 'El máximo es 500 pastillas' })
  pastillasTotales: number;

  // Día en que empieza el tratamiento (la fecha local del usuario)
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'La fecha debe tener el formato AAAA-MM-DD' })
  fechaInicio: string;
}