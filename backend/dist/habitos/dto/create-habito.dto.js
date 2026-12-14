var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import * as openapi from "@nestjs/swagger";
import { IsString, IsNotEmpty, IsInt, Min, Max, Length, IsOptional } from 'class-validator';
export class CreateHabitoDto {
    nombre;
    meta;
    clave;
    static _OPENAPI_METADATA_FACTORY() {
        return { nombre: { required: true, type: () => String, minLength: 2, maxLength: 60 }, meta: { required: true, type: () => Number, minimum: 1, maximum: 50 }, clave: { required: false, type: () => String, minLength: 2, maxLength: 30 } };
    }
}
__decorate([
    IsString({ message: 'El nombre debe ser una cadena' }),
    IsNotEmpty({ message: 'El nombre no puede ir vacio' }),
    Length(2, 60, { message: 'El nombre debe tener entre 2 y 60 caracteres' }),
    __metadata("design:type", String)
], CreateHabitoDto.prototype, "nombre", void 0);
__decorate([
    IsInt({ message: 'La meta debe ser un número entero' }),
    Min(1, { message: 'La meta mínima es 1' }),
    Max(50, { message: 'La meta máxima es 50' }),
    __metadata("design:type", Number)
], CreateHabitoDto.prototype, "meta", void 0);
__decorate([
    IsOptional(),
    IsString({ message: 'La clave debe ser una cadena' }),
    Length(2, 30, { message: 'La clave debe tener entre 2 y 30 caracteres' }),
    __metadata("design:type", String)
], CreateHabitoDto.prototype, "clave", void 0);
//# sourceMappingURL=create-habito.dto.js.map