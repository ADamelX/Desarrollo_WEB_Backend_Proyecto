// src/auth/captcha.service.ts
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { createHmac, randomInt } from 'crypto';
import { JWT_SECRET } from './jwt.constants.js';

@Injectable()
export class CaptchaService {
  constructor(private readonly jwtService: JwtService) {}

  // Clave propia del CAPTCHA, distinta a la de los tokens de sesión
  private clave(): string {
    return `${JWT_SECRET}:captcha`;
  }

  // Huella de la respuesta correcta (no se puede revertir sin la clave)
  private huella(respuesta: number): string {
    return createHmac('sha256', this.clave()).update(String(respuesta)).digest('hex');
  }

  // Crea una suma nueva. No se guarda nada en el servidor
  async generar() {
    const a = randomInt(1, 10);
    const b = randomInt(1, 10);
    const id = await this.jwtService.signAsync(
      { h: this.huella(a + b) },
      { secret: this.clave(), expiresIn: '5m' },
    );
    return { id, pregunta: `¿Cuánto es ${a} + ${b}?` };
  }

  // Revisa la respuesta usando solo lo que trae el token
  async validar(id: string, respuesta: string): Promise<boolean> {
    try {
      const { h } = await this.jwtService.verifyAsync<{ h: string }>(id, { secret: this.clave() });
      return h === this.huella(Number(respuesta));
    } catch {
      return false;
    }
  }
}