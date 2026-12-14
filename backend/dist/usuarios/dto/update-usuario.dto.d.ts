import { CreateUsuarioDto } from './create-usuario.dto.js';
declare const UpdateUsuarioDto_base: import("@nestjs/common").Type<Partial<Omit<CreateUsuarioDto, "contrasena">>>;
export declare class UpdateUsuarioDto extends UpdateUsuarioDto_base {
}
export {};
