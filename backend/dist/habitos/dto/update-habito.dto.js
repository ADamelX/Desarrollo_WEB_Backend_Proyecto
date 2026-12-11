import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateHabitoDto } from './create-habito.dto.js';
export class UpdateHabitoDto extends PartialType(OmitType(CreateHabitoDto, ['clave'])) {
}
//# sourceMappingURL=update-habito.dto.js.map