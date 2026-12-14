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
import { Controller, Get, Query, Req, StreamableFile, UseGuards } from '@nestjs/common';
import { ReportesService } from './reportes.service.js';
import { FechaQueryDto } from './dto/fecha-query.dto.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
let ReportesController = class ReportesController {
    reportesService;
    constructor(reportesService) {
        this.reportesService = reportesService;
    }
    estadisticas(query, request) {
        return this.reportesService.estadisticas(request.user.id, query.fecha);
    }
    async pdf(query, request) {
        const archivo = await this.reportesService.generarPdf(request.user, query.fecha);
        return new StreamableFile(archivo, {
            type: 'application/pdf',
            disposition: 'attachment; filename="reporte-vitahabits.pdf"',
        });
    }
};
__decorate([
    Get('estadisticas'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Query()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FechaQueryDto, Object]),
    __metadata("design:returntype", void 0)
], ReportesController.prototype, "estadisticas", null);
__decorate([
    Get('pdf'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Query()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FechaQueryDto, Object]),
    __metadata("design:returntype", Promise)
], ReportesController.prototype, "pdf", null);
ReportesController = __decorate([
    ApiTags('Reportes'),
    ApiBearerAuth(),
    Controller('reportes'),
    UseGuards(AuthGuard),
    __metadata("design:paramtypes", [ReportesService])
], ReportesController);
export { ReportesController };
//# sourceMappingURL=reportes.controller.js.map