import { CreateUsuarioDto } from '../../usuarios/dto/create-usuario.dto.js';
declare const LoginDto_base: import("@nestjs/common").Type<Pick<CreateUsuarioDto, "correo" | "contrasena">>;
export declare class LoginDto extends LoginDto_base {
    captchaId: string;
    captchaRespuesta: string;
}
export {};
