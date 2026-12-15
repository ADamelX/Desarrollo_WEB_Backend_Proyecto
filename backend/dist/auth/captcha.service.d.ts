import { JwtService } from '@nestjs/jwt';
export declare class CaptchaService {
    private readonly jwtService;
    constructor(jwtService: JwtService);
    private clave;
    private huella;
    generar(): Promise<{
        id: string;
        pregunta: string;
    }>;
    validar(id: string, respuesta: string): Promise<boolean>;
}
