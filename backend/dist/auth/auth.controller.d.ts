import type { Request } from 'express';
import { AuthService } from './auth.service.js';
import { CaptchaService } from './captcha.service.js';
import { LoginDto } from './dto/login.dto.js';
import { OlvideDto } from './dto/olvide.dto.js';
import { RestablecerDto } from './dto/restablecer.dto.js';
export declare class AuthController {
    private readonly authService;
    private readonly captchaService;
    constructor(authService: AuthService, captchaService: CaptchaService);
    private datosCliente;
    captcha(): {
        id: `${string}-${string}-${string}-${string}-${string}`;
        pregunta: string;
    };
    login(loginDto: LoginDto, request: Request): Promise<{
        id: number;
        nombre: string;
        correo: string;
        rol: string;
        token: string;
    }>;
    logout(request: Request & {
        user: {
            id: number;
            correo: string;
        };
    }): Promise<{
        mensaje: string;
    }>;
    olvide(dto: OlvideDto, request: Request): Promise<{
        mensaje: string;
    }>;
    restablecer(dto: RestablecerDto, request: Request): Promise<{
        mensaje: string;
    }>;
}
