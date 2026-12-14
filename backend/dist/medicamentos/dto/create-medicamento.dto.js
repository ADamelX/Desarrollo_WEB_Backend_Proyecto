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
import { IsString, IsNotEmpty, IsInt, IsIn, IsOptional, Length, MaxLength, Min, Max, Matches } from 'class-validator';
export class CreateMedicamentoDto {
    nombre;
    marca;
    frecuenciaHoras;
    horaRecordatorio;
    pastillasTotales;
    fechaInicio;
    static _OPENAPI_METADATA_FACTORY() {
        return { nombre: { required: true, type: () => String, minLength: 2, maxLength: 50 }, marca: { required: false, type: () => String, maxLength: 50 }, frecuenciaHoras: { required: true, type: () => Number, enum: [24, 12, 8, 6] }, horaRecordatorio: { required: true, type: () => String, pattern: "^([01]\\d|2[0-3]):[0-5]\\d$" }, pastillasTotales: { required: true, type: () => Number, minimum: 1, maximum: 500 }, fechaInicio: { required: true, type: () => String, pattern: "^\\d{4}-\\d{2}-\\d{2}$" } };
    }
}
__decorate([
    IsString({ message: 'El nombre debe ser una cadena' }),
    IsNotEmpty({ message: 'El nombre no puede ir vacio' }),
    Length(2, 50, { message: 'El nombre debe tener entre 2 y 50 caracteres' }),
    __metadata("design:type", String)
], CreateMedicamentoDto.prototype, "nombre", void 0);
__decorate([
    IsOptional(),
    IsString({ message: 'La marca debe ser una cadena' }),
    MaxLength(50, { message: 'La marca no debe pasar de 50 caracteres' }),
    __metadata("design:type", String)
], CreateMedicamentoDto.prototype, "marca", void 0);
__decorate([
    IsIn([24, 12, 8, 6], { message: 'La frecuencia debe ser 24, 12, 8 o 6 horas' }),
    __metadata("design:type", Number)
], CreateMedicamentoDto.prototype, "frecuenciaHoras", void 0);
__decorate([
    Matches(/^([01]\d|2[0-3]):[0-5]\d$/, { message: 'La hora debe tener el formato HH:MM' }),
    __metadata("design:type", String)
], CreateMedicamentoDto.prototype, "horaRecordatorio", void 0);
__decorate([
    IsInt({ message: 'La cantidad de pastillas debe ser un número entero' }),
    Min(1, { message: 'Debe haber al menos 1 pastilla' }),
    Max(500, { message: 'El máximo es 500 pastillas' }),
    __metadata("design:type", Number)
], CreateMedicamentoDto.prototype, "pastillasTotales", void 0);
__decorate([
    Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'La fecha debe tener el formato AAAA-MM-DD' }),
    __metadata("design:type", String)
], CreateMedicamentoDto.prototype, "fechaInicio", void 0);
//# sourceMappingURL=create-medicamento.dto.js.map