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
import { IsString, IsNotEmpty, IsEmail, Length, MaxLength } from 'class-validator';
export class CreateUsuarioDto {
    nombre;
    correo;
    contrasena;
    static _OPENAPI_METADATA_FACTORY() {
        return { nombre: { required: true, type: () => String, minLength: 2, maxLength: 50 }, correo: { required: true, type: () => String, maxLength: 100, format: "email" }, contrasena: { required: true, type: () => String, minLength: 8, maxLength: 64 } };
    }
}
__decorate([
    IsString({ message: 'El nombre debe ser una cadena' }),
    IsNotEmpty({ message: 'El nombre no puede ir vacio' }),
    Length(2, 50, { message: 'El nombre debe tener entre 2 y 50 caracteres' }),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "nombre", void 0);
__decorate([
    IsEmail({}, { message: 'El correo no es válido' }),
    MaxLength(100, { message: 'El correo no debe pasar de 100 caracteres' }),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "correo", void 0);
__decorate([
    IsString({ message: 'La contraseña debe ser una cadena' }),
    Length(8, 64, { message: 'La contraseña debe tener entre 8 y 64 caracteres' }),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "contrasena", void 0);
//# sourceMappingURL=create-usuario.dto.js.map