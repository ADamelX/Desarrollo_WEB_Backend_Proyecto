var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import * as openapi_import_1 from "./medicamento.entity.js";
import * as openapi from "@nestjs/swagger";
import { Entity, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne } from 'typeorm';
import { Medicamento } from './medicamento.entity.js';
let TomaMedicamento = class TomaMedicamento {
    id;
    fechaHora;
    medicamento;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, fechaHora: { required: true, type: () => Date }, medicamento: { required: true, type: () => openapi_import_1.Medicamento } };
    }
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], TomaMedicamento.prototype, "id", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], TomaMedicamento.prototype, "fechaHora", void 0);
__decorate([
    ManyToOne(() => Medicamento, (medicamento) => medicamento.tomas, { nullable: false }),
    __metadata("design:type", Object)
], TomaMedicamento.prototype, "medicamento", void 0);
TomaMedicamento = __decorate([
    Entity('tomas_medicamento')
], TomaMedicamento);
export { TomaMedicamento };
//# sourceMappingURL=toma-medicamento.entity.js.map