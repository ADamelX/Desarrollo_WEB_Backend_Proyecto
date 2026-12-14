// src/reportes/reportes.controller.ts
import { Controller, Get, Query, Req, StreamableFile, UseGuards } from '@nestjs/common';
import { ReportesService } from './reportes.service.js';
import { FechaQueryDto } from './dto/fecha-query.dto.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import type { PeticionAutenticada } from '../auth/tipos.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
// ...
@ApiTags('Reportes')   // título del grupo en Swagger
@ApiBearerAuth()   
@Controller('reportes')   // Ruta base: /reportes
@UseGuards(AuthGuard)     // Exige haber iniciado sesión
export class ReportesController {

  constructor(private readonly reportesService: ReportesService) {}

  // GET /reportes/estadisticas?fecha=2026-12-11 - datos para el gráfico
  @Get('estadisticas')
  estadisticas(@Query() query: FechaQueryDto, @Req() request: PeticionAutenticada) {
    return this.reportesService.estadisticas(request.user.id, query.fecha);
  }

  // GET /reportes/pdf?fecha=2026-12-11 - descarga el reporte en PDF
  @Get('pdf')
  async pdf(@Query() query: FechaQueryDto, @Req() request: PeticionAutenticada) {
    const archivo = await this.reportesService.generarPdf(request.user, query.fecha);
    return new StreamableFile(archivo, {
      type: 'application/pdf',
      disposition: 'attachment; filename="reporte-vitahabits.pdf"',
    });
  }
}