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
import * as openapi_import_2 from "./toma-medicamento.entity.js";
import * as openapi from "@nestjs/swagger";
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';
import { TomaMedicamento } from './toma-medicamento.entity.js';
let Medicamento = class Medicamento {
    id;
    nombre;
    marca;
    frecuenciaHoras;
    horaRecordatorio;
    pastillasTotales;
    pastillasRestantes;
    fechaInicio;
    fechaFin;
    activo;
    creadoEn;
    usuario;
    tomas;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, nombre: { required: true, type: () => String }, marca: { required: true, type: () => String }, frecuenciaHoras: { required: true, type: () => Number }, horaRecordatorio: { required: true, type: () => String }, pastillasTotales: { required: true, type: () => Number }, pastillasRestantes: { required: true, type: () => Number }, fechaInicio: { required: true, type: () => String }, fechaFin: { required: true, type: () => String }, activo: { required: true, type: () => Boolean }, creadoEn: { required: true, type: () => Date }, usuario: { required: true, type: () => openapi_import_1.Usuario }, tomas: { required: true, type: () => [openapi_import_2.TomaMedicamento] } };
    }
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Medicamento.prototype, "id", void 0);
__decorate([
    Column({ length: 50, nullable: false }),
    __metadata("design:type", String)
], Medicamento.prototype, "nombre", void 0);
__decorate([
    Column({ length: 50, default: '' }),
    __metadata("design:type", String)
], Medicamento.prototype, "marca", void 0);
__decorate([
    Column({ nullable: false }),
    __metadata("design:type", Number)
], Medicamento.prototype, "frecuenciaHoras", void 0);
__decorate([
    Column({ length: 5, nullable: false }),
    __metadata("design:type", String)
], Medicamento.prototype, "horaRecordatorio", void 0);
__decorate([
    Column({ nullable: false }),
    __metadata("design:type", Number)
], Medicamento.prototype, "pastillasTotales", void 0);
__decorate([
    Column({ nullable: false }),
    __metadata("design:type", Number)
], Medicamento.prototype, "pastillasRestantes", void 0);
__decorate([
    Column({ type: 'date', nullable: false }),
    __metadata("design:type", String)
], Medicamento.prototype, "fechaInicio", void 0);
__decorate([
    Column({ type: 'date', nullable: false }),
    __metadata("design:type", String)
], Medicamento.prototype, "fechaFin", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], Medicamento.prototype, "activo", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Medicamento.prototype, "creadoEn", void 0);
__decorate([
    ManyToOne(() => Usuario, { nullable: false }),
    __metadata("design:type", Object)
], Medicamento.prototype, "usuario", void 0);
__decorate([
    OneToMany(() => TomaMedicamento, (toma) => toma.medicamento),
    __metadata("design:type", Object)
], Medicamento.prototype, "tomas", void 0);
Medicamento = __decorate([
    Entity('medicamentos')
], Medicamento);
export { Medicamento };
//# sourceMappingURL=medicamento.entity.js.map