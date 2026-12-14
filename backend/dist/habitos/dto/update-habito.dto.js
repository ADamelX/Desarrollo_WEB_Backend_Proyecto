import * as openapi from "@nestjs/swagger";
import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateHabitoDto } from './create-habito.dto.js';
export class UpdateHabitoDto extends PartialType(OmitType(CreateHabitoDto, ['clave'])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=update-habito.dto.js.map