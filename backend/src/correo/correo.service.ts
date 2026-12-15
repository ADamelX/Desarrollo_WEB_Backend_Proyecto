// src/correo/correo.service.ts
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class CorreoService {
  private readonly logger = new Logger(CorreoService.name);

  // Envía un correo con la API de Brevo (por HTTPS: funciona también en el plan gratuito de Render)
  async enviar(destino: string, asunto: string, html: string): Promise<void> {
    const clave = process.env.BREVO_API_KEY;
    const remitente = process.env.MAIL_FROM;

    if (!clave || !remitente) {
      if (process.env.NODE_ENV !== 'production') {
        // Solo en desarrollo: se muestra el correo en la consola
        this.logger.warn(`[CORREO NO CONFIGURADO] Para: ${destino} | ${asunto}\n${html}`);
      } else {
        this.logger.error('El correo no está configurado (faltan BREVO_API_KEY y MAIL_FROM)');
      }
      return;
    }

    const respuesta = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': clave, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: 'VitaHabits', email: remitente },
        to: [{ email: destino }],
        subject: asunto,
        htmlContent: html,
      }),
      signal: AbortSignal.timeout(10000), // no esperar más de 10 segundos
    });

    if (!respuesta.ok) {
      throw new Error(`Brevo respondió ${respuesta.status}: ${await respuesta.text()}`);
    }
  }
}