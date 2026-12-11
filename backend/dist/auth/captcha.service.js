var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { randomInt, randomUUID } from 'crypto';
let CaptchaService = class CaptchaService {
    retos = new Map();
    generar() {
        const a = randomInt(1, 10);
        const b = randomInt(1, 10);
        const id = randomUUID();
        this.retos.set(id, { respuesta: a + b, expira: Date.now() + 5 * 60000 });
        return { id, pregunta: `¿Cuánto es ${a} + ${b}?` };
    }
    validar(id, respuesta) {
        const reto = this.retos.get(id);
        this.retos.delete(id);
        return !!reto && reto.expira > Date.now() && reto.respuesta === Number(respuesta);
    }
};
CaptchaService = __decorate([
    Injectable()
], CaptchaService);
export { CaptchaService };
//# sourceMappingURL=captcha.service.js.map