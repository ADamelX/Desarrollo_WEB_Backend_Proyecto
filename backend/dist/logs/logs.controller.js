var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import * as openapi_import_1 from "./entities/log-acceso.entity.js";
import * as openapi from "@nestjs/swagger";
import { Controller, Get, UseGuards } from '@nestjs/common';
import { LogsService } from './logs.service.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/guards/roles.decorator.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
let LogsController = class LogsController {
    logsService;
    constructor(logsService) {
        this.logsService = logsService;
    }
    findAll() {
        return this.logsService.findAll();
    }
};
__decorate([
    Get(),
    UseGuards(AuthGuard, RolesGuard),
    Roles('admin'),
    openapi.ApiResponse({ status: 200, type: [openapi_import_1.LogAcceso] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LogsController.prototype, "findAll", null);
LogsController = __decorate([
    ApiTags('Logs'),
    ApiBearerAuth(),
    Controller('logs'),
    __metadata("design:paramtypes", [LogsService])
], LogsController);
export { LogsController };
//# sourceMappingURL=logs.controller.js.map