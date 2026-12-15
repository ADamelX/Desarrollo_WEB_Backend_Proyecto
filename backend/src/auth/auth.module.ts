// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UsuariosModule } from '../usuarios/usuarios.module.js';
import { LogsModule } from '../logs/logs.module.js';
import { CorreoModule } from '../correo/correo.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { CaptchaService } from './captcha.service.js';
import { JWT_SECRET } from './jwt.constants.js';

@Module({
  imports: [
    UsuariosModule,
    LogsModule,
    CorreoModule,
    JwtModule.register({
      global: true,
      secret: JWT_SECRET,
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, CaptchaService],
})
export class AuthModule {}