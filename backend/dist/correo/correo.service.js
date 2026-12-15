var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var CorreoService_1;
import { Injectable, Logger } from '@nestjs/common';
let CorreoService = CorreoService_1 = class CorreoService {
    logger = new Logger(CorreoService_1.name);
    async enviar(destino, asunto, html) {
        const clave = process.env.BREVO_API_KEY;
        const remitente = process.env.MAIL_FROM;
        if (!clave || !remitente) {
            if (process.env.NODE_ENV !== 'production') {
                this.logger.warn(`[CORREO NO CONFIGURADO] Para: ${destino} | ${asunto}\n${html}`);
            }
            else {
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
            signal: AbortSignal.timeout(10000),
        });
        if (!respuesta.ok) {
            throw new Error(`Brevo respondió ${respuesta.status}: ${await respuesta.text()}`);
        }
    }
};
CorreoService = CorreoService_1 = __decorate([
    Injectable()
], CorreoService);
export { CorreoService };
//# sourceMappingURL=correo.service.js.map