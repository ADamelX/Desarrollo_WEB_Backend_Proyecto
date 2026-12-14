import * as openapi from "@nestjs/swagger";
import { PickType } from '@nestjs/swagger';
import { CreateUsuarioDto } from '../../usuarios/dto/create-usuario.dto.js';
export class OlvideDto extends PickType(CreateUsuarioDto, ['correo']) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=olvide.dto.js.map