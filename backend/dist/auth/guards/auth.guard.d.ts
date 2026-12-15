import { CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SesionesService } from '../sesiones.service.js';
export declare class AuthGuard implements CanActivate {
    private readonly jwtService;
    private readonly sesiones;
    constructor(jwtService: JwtService, sesiones: SesionesService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
