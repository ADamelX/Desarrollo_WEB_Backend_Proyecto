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
import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { AuthService } from './auth.service.js';
import { CaptchaService } from './captcha.service.js';
import { LoginDto } from './dto/login.dto.js';
import { OlvideDto } from './dto/olvide.dto.js';
import { RestablecerDto } from './dto/restablecer.dto.js';
import { AuthGuard } from './guards/auth.guard.js';
let AuthController = class AuthController {
    authService;
    captchaService;
    constructor(authService, captchaService) {
        this.authService = authService;
        this.captchaService = captchaService;
    }
    datosCliente(request) {
        return {
            ip: request.ip ?? 'desconocida',
            navegador: (request.headers['user-agent'] ?? 'desconocido').slice(0, 255),
        };
    }
    captcha() {
        return this.captchaService.generar();
    }
    login(loginDto, request) {
        const { ip, navegador } = this.datosCliente(request);
        return this.authService.login(loginDto, ip, navegador);
    }
    logout(request) {
        const { ip, navegador } = this.datosCliente(request);
        return this.authService.logout(request.user, request.token, ip, navegador);
    }
    olvide(dto, request) {
        const { ip, navegador } = this.datosCliente(request);
        return this.authService.olvideContrasena(dto.correo, ip, navegador);
    }
    restablecer(dto, request) {
        const { ip, navegador } = this.datosCliente(request);
        return this.authService.restablecerContrasena(dto, ip, navegador);
    }
};
__decorate([
    Get('captcha'),
    Throttle({ default: { limit: 20, ttl: 60000 } }),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "captcha", null);
__decorate([
    Post('login'),
    HttpCode(HttpStatus.OK),
    Throttle({ default: { limit: 5, ttl: 60000 } }),
    openapi.ApiResponse({ status: HttpStatus.OK }),
    __param(0, Body()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LoginDto, Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "login", null);
__decorate([
    Post('logout'),
    UseGuards(AuthGuard),
    HttpCode(HttpStatus.OK),
    openapi.ApiResponse({ status: HttpStatus.OK }),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "logout", null);
__decorate([
    Post('olvide'),
    HttpCode(HttpStatus.OK),
    Throttle({ default: { limit: 3, ttl: 60000 } }),
    openapi.ApiResponse({ status: HttpStatus.OK }),
    __param(0, Body()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [OlvideDto, Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "olvide", null);
__decorate([
    Post('restablecer'),
    HttpCode(HttpStatus.OK),
    Throttle({ default: { limit: 5, ttl: 60000 } }),
    openapi.ApiResponse({ status: HttpStatus.OK }),
    __param(0, Body()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RestablecerDto, Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "restablecer", null);
AuthController = __decorate([
    ApiTags('Autenticación'),
    ApiBearerAuth(),
    Controller('auth'),
    __metadata("design:paramtypes", [AuthService,
        CaptchaService])
], AuthController);
export { AuthController };
//# sourceMappingURL=auth.controller.js.map