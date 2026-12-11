import { CreateUsuarioDto } from '../../usuarios/dto/create-usuario.dto.js';
declare const RestablecerDto_base: import("@nestjs/mapped-types").MappedType<Pick<CreateUsuarioDto, "contrasena">>;
export declare class RestablecerDto extends RestablecerDto_base {
    token: string;
}
export {};
