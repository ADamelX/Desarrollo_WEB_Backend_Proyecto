import * as openapi from "@nestjs/swagger";
import { PartialType } from '@nestjs/mapped-types';
import { CreateMedicamentoDto } from './create-medicamento.dto.js';
export class UpdateMedicamentoDto extends PartialType(CreateMedicamentoDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=update-medicamento.dto.js.map