var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { createHmac, randomInt } from 'crypto';
import { JWT_SECRET } from './jwt.constants.js';
let CaptchaService = class CaptchaService {
    jwtService;
    constructor(jwtService) {
        this.jwtService = jwtService;
    }
    clave() {
        return `${JWT_SECRET}:captcha`;
    }
    huella(respuesta) {
        return createHmac('sha256', this.clave()).update(String(respuesta)).digest('hex');
    }
    async generar() {
        const a = randomInt(1, 10);
        const b = randomInt(1, 10);
        const id = await this.jwtService.signAsync({ h: this.huella(a + b) }, { secret: this.clave(), expiresIn: '5m' });
        return { id, pregunta: `¿Cuánto es ${a} + ${b}?` };
    }
    async validar(id, respuesta) {
        try {
            const { h } = await this.jwtService.verifyAsync(id, { secret: this.clave() });
            return h === this.huella(Number(respuesta));
        }
        catch {
            return false;
        }
    }
};
CaptchaService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [JwtService])
], CaptchaService);
export { CaptchaService };
//# sourceMappingURL=captcha.service.js.map