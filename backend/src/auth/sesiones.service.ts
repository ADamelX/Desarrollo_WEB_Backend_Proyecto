// src/auth/sesiones.service.ts
import { Injectable } from '@nestjs/common';

// "Lista negra" de tokens cerrados. Se guarda en memoria: si el servidor se reinicia, se borra.
// Cada token se olvida solo cuando vence, así que la lista no crece sin límite.
@Injectable()
export class SesionesService {
  private revocados = new Map<string, number>(); // token -> cuándo vence (en milisegundos)

  revocar(token: string, vence: number) {
    const ahora = Date.now();
    for (const [guardado, expira] of this.revocados) {
      if (expira <= ahora) this.revocados.delete(guardado);
    }
    this.revocados.set(token, vence * 1000); // "exp" del token viene en segundos
  }

  estaRevocado(token: string): boolean {
    return this.revocados.has(token);
  }
}