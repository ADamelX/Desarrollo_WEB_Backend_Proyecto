import { HabitosService } from '../habitos/habitos.service.js';
import { MedicamentosService } from '../medicamentos/medicamentos.service.js';
export declare class ReportesService {
    private readonly habitosService;
    private readonly medicamentosService;
    constructor(habitosService: HabitosService, medicamentosService: MedicamentosService);
    private restarDias;
    private limpiar;
    private calcular;
    estadisticas(usuarioId: number, fecha: string): Promise<{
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
    private tabla;
    generarPdf(usuario: {
        id: number;
        correo: string;
    }, fecha: string): Promise<Buffer>;
}
