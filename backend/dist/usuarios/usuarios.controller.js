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
import * as openapi_import_1 from "./entities/usuario.entity.js";
import * as openapi from "@nestjs/swagger";
import { Controller, Get, Post, Patch, Delete, HttpCode, HttpStatus, Param, Body, UseGuards } from '@nestjs/common';
import { UsuariosService } from './usuarios.service.js';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';
import { UpdateUsuarioDto } from './dto/update-usuario.dto.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/guards/roles.decorator.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
let UsuariosController = class UsuariosController {
    usuariosService;
    constructor(usuariosService) {
        this.usuariosService = usuariosService;
    }
    findAll() {
        return this.usuariosService.findAll();
    }
    findOne(id) {
        return this.usuariosService.findOne(+id);
    }
    create(createUsuarioDto) {
        return this.usuariosService.create(createUsuarioDto);
    }
    update(id, updateUsuarioDto) {
        return this.usuariosService.update(+id, updateUsuarioDto);
    }
    remove(id) {
        return this.usuariosService.remove(+id);
    }
};
__decorate([
    Get(),
    UseGuards(AuthGuard, RolesGuard),
    Roles('admin'),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.Usuario] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsuariosController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    UseGuards(AuthGuard, RolesGuard),
    Roles('admin'),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.Usuario }),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsuariosController.prototype, "findOne", null);
__decorate([
    Throttle({ default: { limit: 5, ttl: 60000 } }),
    Post(),
    HttpCode(HttpStatus.CREATED),
    openapi.ApiResponse({ status: HttpStatus.CREATED }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateUsuarioDto]),
    __metadata("design:returntype", void 0)
], UsuariosController.prototype, "create", null);
__decorate([
    Patch(':id'),
    UseGuards(AuthGuard, RolesGuard),
    Roles('admin'),
    openapi.ApiResponse({ status: 200, type: openapi_import_1.Usuario }),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateUsuarioDto]),
    __metadata("design:returntype", Promise)
], UsuariosController.prototype, "update", null);
__decorate([
    Delete(':id'),
    UseGuards(AuthGuard, RolesGuard),
    Roles('admin'),
    HttpCode(HttpStatus.OK),
    openapi.ApiResponse({ status: HttpStatus.OK, type: Object }),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsuariosController.prototype, "remove", null);
UsuariosController = __decorate([
    ApiTags('Usuarios'),
    ApiBearerAuth(),
    Controller('usuarios'),
    __metadata("design:paramtypes", [UsuariosService])
], UsuariosController);
export { UsuariosController };
//# sourceMappingURL=usuarios.controller.js.map