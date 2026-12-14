var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicamentosService } from './medicamentos.service.js';
import { MedicamentosController } from './medicamentos.controller.js';
import { Medicamento } from './entities/medicamento.entity.js';
import { TomaMedicamento } from './entities/toma-medicamento.entity.js';
let MedicamentosModule = class MedicamentosModule {
};
MedicamentosModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([Medicamento, TomaMedicamento])],
        controllers: [MedicamentosController],
        providers: [MedicamentosService],
        exports: [MedicamentosService],
    })
], MedicamentosModule);
export { MedicamentosModule };
//# sourceMappingURL=medicamentos.module.js.map