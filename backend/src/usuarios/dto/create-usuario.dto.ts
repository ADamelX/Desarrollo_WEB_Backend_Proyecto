// src/usuarios/dto/create-usuario.dto.ts
import { IsString, IsNotEmpty, IsEmail, Length, MaxLength } from 'class-validator';

export class CreateUsuarioDto {
  @IsString({ message: 'El nombre debe ser una cadena' })
  @IsNotEmpty({ message: 'El nombre no puede ir vacio' })
  @Length(2, 50, { message: 'El nombre debe tener entre 2 y 50 caracteres' })
  nombre: string;

  @IsEmail({}, { message: 'El correo no es válido' })
  @MaxLength(100, { message: 'El correo no debe pasar de 100 caracteres' })
  correo: string;

  @IsString({ message: 'La contraseña debe ser una cadena' })
  @Length(8, 64, { message: 'La contraseña debe tener entre 8 y 64 caracteres' })
  contrasena: string;
}