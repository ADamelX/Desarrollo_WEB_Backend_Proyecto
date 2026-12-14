import { CreateUsuarioDto } from '../../usuarios/dto/create-usuario.dto.js';
declare const RestablecerDto_base: import("@nestjs/common").Type<Pick<CreateUsuarioDto, "contrasena">>;
export declare class RestablecerDto extends RestablecerDto_base {
    token: string;
}
export {};
