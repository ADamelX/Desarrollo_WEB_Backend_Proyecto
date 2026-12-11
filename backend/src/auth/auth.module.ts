import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UsuariosModule } from '../usuarios/usuarios.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { CaptchaService } from './captcha.service.js';
import { JWT_SECRET } from './jwt.constants.js';
import { LogsModule } from '../logs/logs.module.js';

@Module({
  imports: [
    UsuariosModule,
    LogsModule,  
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