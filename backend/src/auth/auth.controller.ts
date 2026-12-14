// src/auth/auth.controller.ts
import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service.js';
import { CaptchaService } from './captcha.service.js';
import { LoginDto } from './dto/login.dto.js';
import { AuthGuard } from './guards/auth.guard.js';
import { OlvideDto } from './dto/olvide.dto.js';
import { RestablecerDto } from './dto/restablecer.dto.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
// ...
@ApiTags('Autenticación')   // título del grupo en Swagger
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
  captcha() {
    return this.captchaService.generar();
  }

  // POST /auth/login
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() loginDto: LoginDto, @Req() request: Request) {
    const { ip, navegador } = this.datosCliente(request);
    return this.authService.login(loginDto, ip, navegador);
  }

  // POST /auth/logout - requiere estar con sesión iniciada
  @Post('logout')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  logout(@Req() request: Request & { user: { id: number; correo: string } }) {
    const { ip, navegador } = this.datosCliente(request);
    return this.authService.logout(request.user, ip, navegador);
  }
    // POST /auth/olvide - pide el enlace de recuperación
  @Post('olvide')
  @HttpCode(HttpStatus.OK)
  olvide(@Body() dto: OlvideDto, @Req() request: Request) {
    const { ip, navegador } = this.datosCliente(request);
    return this.authService.olvideContrasena(dto.correo, ip, navegador);
  }

  // POST /auth/restablecer - cambia la contraseña con el token
  @Post('restablecer')
  @HttpCode(HttpStatus.OK)
  restablecer(@Body() dto: RestablecerDto, @Req() request: Request) {
    const { ip, navegador } = this.datosCliente(request);
    return this.authService.restablecerContrasena(dto, ip, navegador);
  }
}