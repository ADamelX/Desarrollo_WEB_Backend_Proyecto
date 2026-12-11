var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';
let Usuario = class Usuario {
    id;
    nombre;
    correo;
    contrasena;
    rol;
    intentosFallidos;
    bloqueadoHasta;
    tokenRecuperacion;
    tokenExpira;
    activo;
    creadoEn;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Usuario.prototype, "id", void 0);
__decorate([
    Column({ length: 50, nullable: false }),
    __metadata("design:type", String)
], Usuario.prototype, "nombre", void 0);
__decorate([
    Column({ length: 100, unique: true, nullable: false }),
    __metadata("design:type", String)
], Usuario.prototype, "correo", void 0);
__decorate([
    Column({ length: 100, nullable: false, select: false }),
    __metadata("design:type", String)
], Usuario.prototype, "contrasena", void 0);
__decorate([
    Column({ length: 20, default: 'usuario' }),
    __metadata("design:type", String)
], Usuario.prototype, "rol", void 0);
__decorate([
    Column({ default: 0 }),
    __metadata("design:type", Number)
], Usuario.prototype, "intentosFallidos", void 0);
__decorate([
    Column({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Usuario.prototype, "bloqueadoHasta", void 0);
__decorate([
    Column({ type: 'varchar', length: 64, nullable: true, select: false }),
    __metadata("design:type", Object)
], Usuario.prototype, "tokenRecuperacion", void 0);
__decorate([
    Column({ type: 'datetime', nullable: true, select: false }),
    __metadata("design:type", Object)
], Usuario.prototype, "tokenExpira", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], Usuario.prototype, "activo", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Usuario.prototype, "creadoEn", void 0);
Usuario = __decorate([
    Entity('usuarios')
], Usuario);
export { Usuario };
//# sourceMappingURL=usuario.entity.js.map