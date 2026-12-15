var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SesionesService } from '../sesiones.service.js';
let AuthGuard = class AuthGuard {
    jwtService;
    sesiones;
    constructor(jwtService, sesiones) {
        this.jwtService = jwtService;
        this.sesiones = sesiones;
    }
    async canActivate(context) {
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
        }
        catch {
            throw new UnauthorizedException('Tu sesión no es válida o venció');
        }
        return true;
    }
};
AuthGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [JwtService,
        SesionesService])
], AuthGuard);
export { AuthGuard };
//# sourceMappingURL=auth.guard.js.map