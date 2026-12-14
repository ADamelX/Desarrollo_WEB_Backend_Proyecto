// src/auth/auth.service.ts
import { BadRequestException, ForbiddenException, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsuariosService } from '../usuarios/usuarios.service.js';
import { LogsService } from '../logs/logs.service.js';
import { CaptchaService } from './captcha.service.js';
import { LoginDto } from './dto/login.dto.js';
import { createHash, randomBytes } from 'crypto';
import { RestablecerDto } from './dto/restablecer.dto.js';

const MAX_INTENTOS = 3;     // intentos fallidos permitidos
const MINUTOS_BLOQUEO = 2;  // tiempo de bloqueo (en un sistema real serían unos 15)
const MINUTOS_TOKEN = 15;   // cuánto dura el enlace de recuperación

@Injectable()
export class AuthService 
{  
  private readonly logger = new Logger(AuthService.name);
  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly captchaService: CaptchaService,
    private readonly logsService: LogsService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto, ip: string, navegador: string) {
    const correo = loginDto.correo.trim().toLowerCase();

    // 1. Revisar el CAPTCHA
    if (!this.captchaService.validar(loginDto.captchaId, loginDto.captchaRespuesta)) {
      throw new BadRequestException('CAPTCHA incorrecto o vencido');
    }

    const usuario = await this.usuariosService.findParaLogin(correo);
    const datosLog = { correo, usuarioId: usuario?.id ?? null, ip, navegador };

    // 2. ¿La cuenta está bloqueada?
    if (usuario?.bloqueadoHasta && usuario.bloqueadoHasta > new Date()) {
      const minutos = Math.ceil((usuario.bloqueadoHasta.getTime() - Date.now()) / 60000);
      throw new ForbiddenException(`Cuenta bloqueada. Intenta de nuevo en ${minutos} minuto(s).`);
    }

    // 3. Revisar correo y contraseña
    if (!usuario || !(await bcrypt.compare(loginDto.contrasena, usuario.contrasena))) {
      await this.logsService.registrar({ ...datosLog, evento: 'intento_fallido' });

      if (usuario) {
        const intentos = usuario.intentosFallidos + 1;

        // Llegó al máximo: se bloquea y el contador vuelve a 0
        if (intentos >= MAX_INTENTOS) {
          const hasta = new Date(Date.now() + MINUTOS_BLOQUEO * 60000);
          await this.usuariosService.guardarIntentos(usuario.id, 0, hasta);
          await this.logsService.registrar({ ...datosLog, evento: 'bloqueo' });
          throw new ForbiddenException(
            `Superaste los ${MAX_INTENTOS} intentos. Cuenta bloqueada por ${MINUTOS_BLOQUEO} minutos.`);
        }

        await this.usuariosService.guardarIntentos(usuario.id, intentos, null);
        throw new UnauthorizedException(
          `Correo o contraseña incorrectos. Te quedan ${MAX_INTENTOS - intentos} intento(s).`);
      }

      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }

    // 4. Todo correcto: se reinician los intentos y se registra el ingreso
    await this.usuariosService.guardarIntentos(usuario.id, 0, null);
    await this.logsService.registrar({ ...datosLog, evento: 'ingreso' });

    const token = await this.jwtService.signAsync({
      id: usuario.id,
      correo: usuario.correo,
      rol: usuario.rol,
    });

    return { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol, token };
  }

  // Registra la salida del sistema
  async logout(usuario: { id: number; correo: string }, ip: string, navegador: string) {
    await this.logsService.registrar({
      correo: usuario.correo,
      usuarioId: usuario.id,
      evento: 'salida',
      ip,
      navegador,
    });
    return { mensaje: 'Sesión cerrada' };
  }
    // Paso 1 de la recuperación: genera el token y "envía" el correo
  async olvideContrasena(correo: string, ip: string, navegador: string) {
    // Siempre la misma respuesta, para no revelar si el correo existe
    const respuesta = {
      mensaje: 'Si el correo existe, te enviamos las instrucciones para recuperar tu contraseña.',
    };

    const usuario = await this.usuariosService.findParaLogin(correo.trim().toLowerCase());
    if (!usuario) return respuesta;

    const token = randomBytes(32).toString('hex');                          // el que recibe el usuario
    const tokenHash = createHash('sha256').update(token).digest('hex');     // el que se guarda
    const expira = new Date(Date.now() + MINUTOS_TOKEN * 60000);

    await this.usuariosService.guardarTokenRecuperacion(usuario.id, tokenHash, expira);
    await this.logsService.registrar({
      correo: usuario.correo, usuarioId: usuario.id, evento: 'recuperacion', ip, navegador,
    });

    // CORREO SIMULADO: en un sistema real aquí se enviaría un email (Nodemailer)
    this.logger.log(
      `[CORREO SIMULADO] Para: ${usuario.correo} | Enlace (vence en ${MINUTOS_TOKEN} min): ` +
      `${process.env.FRONTEND_URL ?? 'http://localhost:3000'}/restablecer?token=${token}`);

    return respuesta;
  }

  // Paso 2: cambia la contraseña usando el token
  async restablecerContrasena(dto: RestablecerDto, ip: string, navegador: string) {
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
}