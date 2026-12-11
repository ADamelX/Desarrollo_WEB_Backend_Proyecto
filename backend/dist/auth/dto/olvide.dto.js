import { PickType } from '@nestjs/mapped-types';
import { CreateUsuarioDto } from '../../usuarios/dto/create-usuario.dto.js';
export class OlvideDto extends PickType(CreateUsuarioDto, ['correo']) {
}
//# sourceMappingURL=olvide.dto.js.map