var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import * as openapi from "@nestjs/swagger";
import { Controller, Get, Post, Delete, HttpCode, HttpStatus, Param, Body, Req, UseGuards } from '@nestjs/common';
import { MedicamentosService } from './medicamentos.service.js';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
let MedicamentosController = class MedicamentosController {
    medicamentosService;
    constructor(medicamentosService) {
        this.medicamentosService = medicamentosService;
    }
    findAll(request) {
        return this.medicamentosService.findAll(request.user.id);
    }
    findOne(id, request) {
        return this.medicamentosService.findOne(+id, request.user.id);
    }
    create(dto, request) {
        return this.medicamentosService.create(dto, request.user.id);
    }
    tomar(id, request) {
        return this.medicamentosService.tomar(+id, request.user.id);
    }
    remove(id, request) {
        return this.medicamentosService.remove(+id, request.user.id);
    }
};
__decorate([
    Get(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "findOne", null);
__decorate([
    Post(),
    HttpCode(HttpStatus.CREATED),
    openapi.ApiResponse({ status: HttpStatus.CREATED }),
    __param(0, Body()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateMedicamentoDto, Object]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "create", null);
__decorate([
    Post(':id/tomar'),
    HttpCode(HttpStatus.OK),
    openapi.ApiResponse({ status: HttpStatus.OK }),
    __param(0, Param('id')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "tomar", null);
__decorate([
    Delete(':id'),
    HttpCode(HttpStatus.OK),
    openapi.ApiResponse({ status: HttpStatus.OK }),
    __param(0, Param('id')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "remove", null);
MedicamentosController = __decorate([
    ApiTags('Medicamentos'),
    ApiBearerAuth(),
    Controller('medicamentos'),
    UseGuards(AuthGuard),
    __metadata("design:paramtypes", [MedicamentosService])
], MedicamentosController);
export { MedicamentosController };
//# sourceMappingURL=medicamentos.controller.js.map