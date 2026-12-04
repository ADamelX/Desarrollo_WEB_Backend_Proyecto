import { CreateUsuarioDto } from './create-usuario.dto.js';
declare const UpdateUsuarioDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateUsuarioDto, "contrasena">>>;
export declare class UpdateUsuarioDto extends UpdateUsuarioDto_base {
}
export {};
