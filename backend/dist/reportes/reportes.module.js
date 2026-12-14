var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { ReportesService } from './reportes.service.js';
import { ReportesController } from './reportes.controller.js';
import { HabitosModule } from '../habitos/habitos.module.js';
import { MedicamentosModule } from '../medicamentos/medicamentos.module.js';
let ReportesModule = class ReportesModule {
};
ReportesModule = __decorate([
    Module({
        imports: [HabitosModule, MedicamentosModule],
        controllers: [ReportesController],
        providers: [ReportesService],
    })
], ReportesModule);
export { ReportesModule };
//# sourceMappingURL=reportes.module.js.map