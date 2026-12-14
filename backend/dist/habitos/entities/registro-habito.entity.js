var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import * as openapi_import_1 from "./habito.entity.js";
import * as openapi from "@nestjs/swagger";
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne } from 'typeorm';
import { Habito } from './habito.entity.js';
let RegistroHabito = class RegistroHabito {
    id;
    fecha;
    creadoEn;
    habito;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, fecha: { required: true, type: () => String }, creadoEn: { required: true, type: () => Date }, habito: { required: true, type: () => openapi_import_1.Habito } };
    }
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], RegistroHabito.prototype, "id", void 0);
__decorate([
    Column({ type: 'date', nullable: false }),
    __metadata("design:type", String)
], RegistroHabito.prototype, "fecha", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], RegistroHabito.prototype, "creadoEn", void 0);
__decorate([
    ManyToOne(() => Habito, (habito) => habito.registros, { nullable: false }),
    __metadata("design:type", Object)
], RegistroHabito.prototype, "habito", void 0);
RegistroHabito = __decorate([
    Entity('registros_habito')
], RegistroHabito);
export { RegistroHabito };
//# sourceMappingURL=registro-habito.entity.js.map