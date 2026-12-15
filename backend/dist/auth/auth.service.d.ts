import { JwtService } from '@nestjs/jwt';
import { UsuariosService } from '../usuarios/usuarios.service.js';
import { LogsService } from '../logs/logs.service.js';
import { CorreoService } from '../correo/correo.service.js';
import { CaptchaService } from './captcha.service.js';
import { SesionesService } from './sesiones.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RestablecerDto } from './dto/restablecer.dto.js';
export declare class AuthService {
    private readonly usuariosService;
    private readonly captchaService;
    private readonly logsService;
    private readonly correoService;
    private readonly sesiones;
    private readonly jwtService;
    private readonly logger;
    constructor(usuariosService: UsuariosService, captchaService: CaptchaService, logsService: LogsService, correoService: CorreoService, sesiones: SesionesService, jwtService: JwtService);
    login(loginDto: LoginDto, ip: string, navegador: string): Promise<{
        id: number;
        nombre: string;
        correo: string;
        rol: string;
        token: string;
    }>;
    logout(usuario: {
        id: number;
        correo: string;
        exp: number;
    }, token: string, ip: string, navegador: string): Promise<{
        mensaje: string;
    }>;
    olvideContrasena(correo: string, ip: string, navegador: string): Promise<{
        mensaje: string;
    }>;
    restablecerContrasena(dto: RestablecerDto, ip: string, navegador: string): Promise<{
        mensaje: string;
    }>;
}
