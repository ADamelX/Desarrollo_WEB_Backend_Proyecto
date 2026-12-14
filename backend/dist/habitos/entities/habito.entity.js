var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import * as openapi_import_1 from "../../usuarios/entities/usuario.entity.js";
import * as openapi_import_2 from "./registro-habito.entity.js";
import * as openapi from "@nestjs/swagger";
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';
import { RegistroHabito } from './registro-habito.entity.js';
let Habito = class Habito {
    id;
    nombre;
    clave;
    esPersonalizado;
    meta;
    racha;
    mejorRacha;
    ultimaFechaCompletado;
    activo;
    creadoEn;
    usuario;
    registros;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, nombre: { required: true, type: () => String }, clave: { required: true, type: () => String, nullable: true }, esPersonalizado: { required: true, type: () => Boolean }, meta: { required: true, type: () => Number }, racha: { required: true, type: () => Number }, mejorRacha: { required: true, type: () => Number }, ultimaFechaCompletado: { required: true, type: () => String, nullable: true }, activo: { required: true, type: () => Boolean }, creadoEn: { required: true, type: () => Date }, usuario: { required: true, type: () => openapi_import_1.Usuario }, registros: { required: true, type: () => [openapi_import_2.RegistroHabito] } };
    }
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Habito.prototype, "id", void 0);
__decorate([
    Column({ length: 60, nullable: false }),
    __metadata("design:type", String)
], Habito.prototype, "nombre", void 0);
__decorate([
    Column({ type: 'varchar', length: 30, nullable: true }),
    __metadata("design:type", Object)
], Habito.prototype, "clave", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], Habito.prototype, "esPersonalizado", void 0);
__decorate([
    Column({ nullable: false }),
    __metadata("design:type", Number)
], Habito.prototype, "meta", void 0);
__decorate([
    Column({ default: 0 }),
    __metadata("design:type", Number)
], Habito.prototype, "racha", void 0);
__decorate([
    Column({ default: 0 }),
    __metadata("design:type", Number)
], Habito.prototype, "mejorRacha", void 0);
__decorate([
    Column({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Habito.prototype, "ultimaFechaCompletado", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], Habito.prototype, "activo", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Habito.prototype, "creadoEn", void 0);
__decorate([
    ManyToOne(() => Usuario, { nullable: false }),
    __metadata("design:type", Object)
], Habito.prototype, "usuario", void 0);
__decorate([
    OneToMany(() => RegistroHabito, (registro) => registro.habito),
    __metadata("design:type", Object)
], Habito.prototype, "registros", void 0);
Habito = __decorate([
    Entity('habitos')
], Habito);
export { Habito };
//# sourceMappingURL=habito.entity.js.map