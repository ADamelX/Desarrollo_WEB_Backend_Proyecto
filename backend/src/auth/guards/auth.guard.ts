// src/auth/guards/auth.guard.ts
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SesionesService } from '../sesiones.service.js';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly sesiones: SesionesService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const [tipo, token] = request.headers.authorization?.split(' ') ?? [];
    if (tipo !== 'Bearer' || !token) {
      throw new UnauthorizedException('Debes iniciar sesión');
    }
    if (this.sesiones.estaRevocado(token)) {
      throw new UnauthorizedException('La sesión ya fue cerrada');
    }
    try {
      request.user = await this.jwtService.verifyAsync(token);
      request.token = token;
    } catch {
      throw new UnauthorizedException('Tu sesión no es válida o venció');
    }
    return true;
  }
}