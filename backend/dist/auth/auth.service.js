var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AuthService_1;
import { BadRequestException, ForbiddenException, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { createHash, randomBytes } from 'crypto';
import { UsuariosService } from '../usuarios/usuarios.service.js';
import { LogsService } from '../logs/logs.service.js';
import { CorreoService } from '../correo/correo.service.js';
import { CaptchaService } from './captcha.service.js';
import { SesionesService } from './sesiones.service.js';
const MAX_INTENTOS = 3;
const MINUTOS_BLOQUEO = 2;
const MINUTOS_TOKEN = 15;
const HASH_FALSO = bcrypt.hashSync('contrasena-falsa', 10);
let AuthService = AuthService_1 = class AuthService {
    usuariosService;
    captchaService;
    logsService;
    correoService;
    sesiones;
    jwtService;
    logger = new Logger(AuthService_1.name);
    constructor(usuariosService, captchaService, logsService, correoService, sesiones, jwtService) {
        this.usuariosService = usuariosService;
        this.captchaService = captchaService;
        this.logsService = logsService;
        this.correoService = correoService;
        this.sesiones = sesiones;
        this.jwtService = jwtService;
    }
    async login(loginDto, ip, navegador) {
        const correo = loginDto.correo.trim().toLowerCase();
        if (!(await this.captchaService.validar(loginDto.captchaId, loginDto.captchaRespuesta))) {
            throw new BadRequestException('CAPTCHA incorrecto o vencido');
        }
        const usuario = await this.usuariosService.findParaLogin(correo);
        const datosLog = { correo, usuarioId: usuario?.id ?? null, ip, navegador };
        if (usuario?.bloqueadoHasta && usuario.bloqueadoHasta > new Date()) {
            const minutos = Math.ceil((usuario.bloqueadoHasta.getTime() - Date.now()) / 60000);
            throw new ForbiddenException(`Cuenta bloqueada. Intenta de nuevo en ${minutos} minuto(s).`);
        }
        const hash = usuario ? usuario.contrasena : HASH_FALSO;
        const correcta = await bcrypt.compare(loginDto.contrasena, hash);
        if (!usuario || !correcta) {
            await this.logsService.registrar({ ...datosLog, evento: 'intento_fallido' });
            if (usuario) {
                const intentos = usuario.intentosFallidos + 1;
                if (intentos >= MAX_INTENTOS) {
                    const hasta = new Date(Date.now() + MINUTOS_BLOQUEO * 60000);
                    await this.usuariosService.guardarIntentos(usuario.id, 0, hasta);
                    await this.logsService.registrar({ ...datosLog, evento: 'bloqueo' });
                    throw new ForbiddenException(`Superaste los ${MAX_INTENTOS} intentos. Cuenta bloqueada por ${MINUTOS_BLOQUEO} minutos.`);
                }
                await this.usuariosService.guardarIntentos(usuario.id, intentos, null);
            }
            throw new UnauthorizedException('Correo o contraseña incorrectos');
        }
        await this.usuariosService.guardarIntentos(usuario.id, 0, null);
        await this.logsService.registrar({ ...datosLog, evento: 'ingreso' });
        const token = await this.jwtService.signAsync({
            id: usuario.id,
            correo: usuario.correo,
            rol: usuario.rol,
        });
        return { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol, token };
    }
    async logout(usuario, token, ip, navegador) {
        this.sesiones.revocar(token, usuario.exp);
        await this.logsService.registrar({
            correo: usuario.correo, usuarioId: usuario.id, evento: 'salida', ip, navegador,
        });
        return { mensaje: 'Sesión cerrada' };
    }
    async olvideContrasena(correo, ip, navegador) {
        const respuesta = {
            mensaje: 'Si el correo existe, te enviamos las instrucciones para recuperar tu contraseña.',
        };
        const usuario = await this.usuariosService.findParaLogin(correo.trim().toLowerCase());
        if (!usuario)
            return respuesta;
        const token = randomBytes(32).toString('hex');
        const tokenHash = createHash('sha256').update(token).digest('hex');
        const expira = new Date(Date.now() + MINUTOS_TOKEN * 60000);
        await this.usuariosService.guardarTokenRecuperacion(usuario.id, tokenHash, expira);
        await this.logsService.registrar({
            correo: usuario.correo, usuarioId: usuario.id, evento: 'recuperacion', ip, navegador,
        });
        const enlace = `${process.env.FRONTEND_URL ?? 'http://localhost:3000'}/restablecer?token=${token}`;
        const nombre = usuario.nombre.replace(/[<>&"']/g, '');
        try {
            await this.correoService.enviar(usuario.correo, 'Recupera tu contraseña de VitaHabits', `<p>Hola ${nombre},</p>
         <p>Para crear una contraseña nueva entra a este enlace (vence en ${MINUTOS_TOKEN} minutos):</p>
         <p><a href="${enlace}">Crear nueva contraseña</a></p>
         <p>Si no lo pediste tú, ignora este mensaje.</p>`);
        }
        catch (error) {
            this.logger.error(`No se pudo enviar el correo de recuperación: ${error}`);
        }
        return respuesta;
    }
    async restablecerContrasena(dto, ip, navegador) {
        const tokenHash = createHash('sha256').update(dto.token).digest('hex');
        const usuario = await this.usuariosService.findPorToken(tokenHash);
        if (!usuario || !usuario.tokenExpira || usuario.tokenExpira < new Date()) {
            throw new BadRequestException('El enlace no es válido o ya venció. Solicita uno nuevo.');
        }
        await this.usuariosService.cambiarContrasena(usuario.id, dto.contrasena);
        await this.logsService.registrar({
            correo: usuario.correo, usuarioId: usuario.id, evento: 'cambio_clave', ip, navegador,
        });
        return { mensaje: 'Contraseña actualizada. Ya puedes iniciar sesión.' };
    }
};
AuthService = AuthService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [UsuariosService,
        CaptchaService,
        LogsService,
        CorreoService,
        SesionesService,
        JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map