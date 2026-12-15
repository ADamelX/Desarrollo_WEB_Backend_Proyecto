// src/auth/auth.controller.ts
import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import type { Request } from 'express';
import { AuthService } from './auth.service.js';
import { CaptchaService } from './captcha.service.js';
import { LoginDto } from './dto/login.dto.js';
import { OlvideDto } from './dto/olvide.dto.js';
import { RestablecerDto } from './dto/restablecer.dto.js';
import { AuthGuard } from './guards/auth.guard.js';
import type { PeticionAutenticada } from './tipos.js';

@ApiTags('Autenticación')
@ApiBearerAuth()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly captchaService: CaptchaService,
  ) {}

  // Datos del cliente para el log de acceso
  private datosCliente(request: Request) {
    return {
      ip: request.ip ?? 'desconocida',
      navegador: (request.headers['user-agent'] ?? 'desconocido').slice(0, 255),
    };
  }

  // GET /auth/captcha
  @Get('captcha')
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  captcha() {
    return this.captchaService.generar();
  }

  // POST /auth/login - máximo 5 intentos por minuto desde la misma IP
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  login(@Body() loginDto: LoginDto, @Req() request: Request) {
    const { ip, navegador } = this.datosCliente(request);
    return this.authService.login(loginDto, ip, navegador);
  }

  // POST /auth/logout - requiere estar con sesión iniciada
  @Post('logout')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  logout(@Req() request: PeticionAutenticada) {
    const { ip, navegador } = this.datosCliente(request);
    return this.authService.logout(request.user, request.token, ip, navegador);
  }

  // POST /auth/olvide - pide el enlace de recuperación
  @Post('olvide')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  olvide(@Body() dto: OlvideDto, @Req() request: Request) {
    const { ip, navegador } = this.datosCliente(request);
    return this.authService.olvideContrasena(dto.correo, ip, navegador);
  }

  // POST /auth/restablecer - cambia la contraseña con el token
  @Post('restablecer')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  restablecer(@Body() dto: RestablecerDto, @Req() request: Request) {
    const { ip, navegador } = this.datosCliente(request);
    return this.authService.restablecerContrasena(dto, ip, navegador);
  }
}