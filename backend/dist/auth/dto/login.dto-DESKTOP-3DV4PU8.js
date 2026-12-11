import { PickType } from '@nestjs/mapped-types';
import { CreateUsuarioDto } from '../../usuarios/dto/create-usuario.dto.js';
export class LoginDto extends PickType(CreateUsuarioDto, ['correo', 'contrasena']) {
}
//# sourceMappingURL=login.dto-DESKTOP-3DV4PU8.js.map