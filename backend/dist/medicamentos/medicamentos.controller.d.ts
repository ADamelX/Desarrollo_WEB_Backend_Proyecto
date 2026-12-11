import { MedicamentosService } from './medicamentos.service.js';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto.js';
import type { PeticionAutenticada } from '../auth/tipos.js';
export declare class MedicamentosController {
    private readonly medicamentosService;
    constructor(medicamentosService: MedicamentosService);
    findAll(request: PeticionAutenticada): Promise<{
        id: number;
        nombre: string;
        marca: string;
        frecuenciaHoras: number;
        horaRecordatorio: string;
        pastillasTotales: number;
        pastillasRestantes: number;
        fechaInicio: string;
        fechaFin: string;
        historialTomas: Date[];
    }[]>;
    findOne(id: string, request: PeticionAutenticada): Promise<{
        id: number;
        nombre: string;
        marca: string;
        frecuenciaHoras: number;
        horaRecordatorio: string;
        pastillasTotales: number;
        pastillasRestantes: number;
        fechaInicio: string;
        fechaFin: string;
        historialTomas: Date[];
    }>;
    create(dto: CreateMedicamentoDto, request: PeticionAutenticada): Promise<{
        id: number;
        nombre: string;
        marca: string;
        frecuenciaHoras: number;
        horaRecordatorio: string;
        pastillasTotales: number;
        pastillasRestantes: number;
        fechaInicio: string;
        fechaFin: string;
        historialTomas: Date[];
    }>;
    tomar(id: string, request: PeticionAutenticada): Promise<{
        id: number;
        nombre: string;
        marca: string;
        frecuenciaHoras: number;
        horaRecordatorio: string;
        pastillasTotales: number;
        pastillasRestantes: number;
        fechaInicio: string;
        fechaFin: string;
        historialTomas: Date[];
    }>;
    remove(id: string, request: PeticionAutenticada): Promise<{
        mensaje: string;
    }>;
}
