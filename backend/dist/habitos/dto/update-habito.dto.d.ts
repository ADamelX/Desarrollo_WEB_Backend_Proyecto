import { CreateHabitoDto } from './create-habito.dto.js';
declare const UpdateHabitoDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateHabitoDto, "clave">>>;
export declare class UpdateHabitoDto extends UpdateHabitoDto_base {
}
export {};
