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
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';
let LogAcceso = class LogAcceso {
    id;
    correo;
    usuarioId;
    evento;
    ip;
    navegador;
    fecha;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, correo: { required: true, type: () => String }, usuarioId: { required: true, type: () => Number, nullable: true }, evento: { required: true, type: () => String }, ip: { required: true, type: () => String }, navegador: { required: true, type: () => String }, fecha: { required: true, type: () => Date } };
    }
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], LogAcceso.prototype, "id", void 0);
__decorate([
    Column({ length: 100 }),
    __metadata("design:type", String)
], LogAcceso.prototype, "correo", void 0);
__decorate([
    Column({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], LogAcceso.prototype, "usuarioId", void 0);
__decorate([
    Column({ length: 20 }),
    __metadata("design:type", String)
], LogAcceso.prototype, "evento", void 0);
__decorate([
    Column({ length: 60 }),
    __metadata("design:type", String)
], LogAcceso.prototype, "ip", void 0);
__decorate([
    Column({ length: 255 }),
    __metadata("design:type", String)
], LogAcceso.prototype, "navegador", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], LogAcceso.prototype, "fecha", void 0);
LogAcceso = __decorate([
    Entity('logs_acceso')
], LogAcceso);
export { LogAcceso };
//# sourceMappingURL=log-acceso.entity.js.map