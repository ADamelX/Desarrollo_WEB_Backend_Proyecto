import * as openapi from "@nestjs/swagger";
import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateUsuarioDto } from './create-usuario.dto.js';
export class UpdateUsuarioDto extends PartialType(OmitType(CreateUsuarioDto, ['contrasena'])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=update-usuario.dto.js.map