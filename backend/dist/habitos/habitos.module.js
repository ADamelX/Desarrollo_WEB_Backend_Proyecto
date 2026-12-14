var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HabitosService } from './habitos.service.js';
import { HabitosController } from './habitos.controller.js';
import { Habito } from './entities/habito.entity.js';
import { RegistroHabito } from './entities/registro-habito.entity.js';
let HabitosModule = class HabitosModule {
};
HabitosModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([Habito, RegistroHabito])],
        controllers: [HabitosController],
        providers: [HabitosService],
        exports: [HabitosService],
    })
], HabitosModule);
export { HabitosModule };
//# sourceMappingURL=habitos.module.js.map