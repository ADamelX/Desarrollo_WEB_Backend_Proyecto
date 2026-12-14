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
import { Controller, Get, Post, Patch, Delete, HttpCode, HttpStatus, Param, Body, Req, UseGuards } from '@nestjs/common';
import { HabitosService } from './habitos.service.js';
import { CreateHabitoDto } from './dto/create-habito.dto.js';
import { UpdateHabitoDto } from './dto/update-habito.dto.js';
import { MarcarHabitoDto } from './dto/marcar-habito.dto.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
let HabitosController = class HabitosController {
    habitosService;
    constructor(habitosService) {
        this.habitosService = habitosService;
    }
    findAll(request) {
        return this.habitosService.findAll(request.user.id);
    }
    findOne(id, request) {
        return this.habitosService.findOne(+id, request.user.id);
    }
    create(dto, request) {
        return this.habitosService.create(dto, request.user.id);
    }
    update(id, dto, request) {
        return this.habitosService.update(+id, dto, request.user.id);
    }
    remove(id, request) {
        return this.habitosService.remove(+id, request.user.id);
    }
    marcar(id, dto, request) {
        return this.habitosService.marcar(+id, dto.fecha, request.user.id);
    }
};
__decorate([
    Get(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], HabitosController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], HabitosController.prototype, "findOne", null);
__decorate([
    Post(),
    HttpCode(HttpStatus.CREATED),
    openapi.ApiResponse({ status: HttpStatus.CREATED }),
    __param(0, Body()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateHabitoDto, Object]),
    __metadata("design:returntype", void 0)
], HabitosController.prototype, "create", null);
__decorate([
    Patch(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id')),
    __param(1, Body()),
    __param(2, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateHabitoDto, Object]),
    __metadata("design:returntype", void 0)
], HabitosController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(HttpStatus.OK),
    openapi.ApiResponse({ status: HttpStatus.OK }),
    __param(0, Param('id')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], HabitosController.prototype, "remove", null);
__decorate([
    Post(':id/marcar'),
    HttpCode(HttpStatus.OK),
    openapi.ApiResponse({ status: HttpStatus.OK }),
    __param(0, Param('id')),
    __param(1, Body()),
    __param(2, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, MarcarHabitoDto, Object]),
    __metadata("design:returntype", void 0)
], HabitosController.prototype, "marcar", null);
HabitosController = __decorate([
    ApiTags('Hábitos'),
    ApiBearerAuth(),
    Controller('habitos'),
    UseGuards(AuthGuard),
    __metadata("design:paramtypes", [HabitosService])
], HabitosController);
export { HabitosController };
//# sourceMappingURL=habitos.controller.js.map