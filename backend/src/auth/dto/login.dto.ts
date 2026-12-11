import { PickType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateUsuarioDto } from '../../usuarios/dto/create-usuario.dto.js';

export class LoginDto extends PickType(CreateUsuarioDto, ['correo', 'contrasena'] as const) {
  @IsString()
  @IsNotEmpty({ message: 'Falta el CAPTCHA' })
  captchaId: string;

  @IsString()
  @IsNotEmpty({ message: 'Resuelve el CAPTCHA' })
  captchaRespuesta: string;
}