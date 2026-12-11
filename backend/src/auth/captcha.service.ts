import { Injectable } from '@nestjs/common';
import { randomInt, randomUUID } from 'crypto';

@Injectable()
export class CaptchaService {
  // Guarda en memoria las respuestas correctas
  private retos = new Map<string, { respuesta: number; expira: number }>();

  // Crea una suma nueva
  generar() {
    const a = randomInt(1, 10);
    const b = randomInt(1, 10);
    const id = randomUUID();
    this.retos.set(id, { respuesta: a + b, expira: Date.now() + 5 * 60000 }); // 5 minutos
    return { id, pregunta: `¿Cuánto es ${a} + ${b}?` };
  }

  // Revisa la respuesta. Cada CAPTCHA sirve una sola vez
  validar(id: string, respuesta: string): boolean {
    const reto = this.retos.get(id);
    this.retos.delete(id);
    return !!reto && reto.expira > Date.now() && reto.respuesta === Number(respuesta);
  }
}