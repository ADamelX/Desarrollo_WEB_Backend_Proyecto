import { StreamableFile } from '@nestjs/common';
import { ReportesService } from './reportes.service.js';
import { FechaQueryDto } from './dto/fecha-query.dto.js';
import type { PeticionAutenticada } from '../auth/tipos.js';
export declare class ReportesController {
    private readonly reportesService;
    constructor(reportesService: ReportesService);
    estadisticas(query: FechaQueryDto, request: PeticionAutenticada): Promise<{
        resumen: {
            habitosActivos: number;
            medicamentosEnCurso: number;
            mejorRacha: number;
            registrosSemana: number;
            cumplimientoSemana: number;
        };
        dias: {
            fecha: string;
            etiqueta: string;
            registros: number;
            cumplidos: number;
            porcentaje: number;
        }[];
    }>;
    pdf(query: FechaQueryDto, request: PeticionAutenticada): Promise<StreamableFile>;
}
