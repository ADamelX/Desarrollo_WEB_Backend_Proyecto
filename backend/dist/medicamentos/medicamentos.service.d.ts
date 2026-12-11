import { Repository } from 'typeorm';
import { Medicamento } from './entities/medicamento.entity.js';
import { TomaMedicamento } from './entities/toma-medicamento.entity.js';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto.js';
export declare class MedicamentosService {
    private repositorio;
    private tomas;
    constructor(repositorio: Repository<Medicamento>, tomas: Repository<TomaMedicamento>);
    private aRespuesta;
    private findPropio;
    findAll(usuarioId: number): Promise<{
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
    findOne(id: number, usuarioId: number): Promise<{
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
    create(dto: CreateMedicamentoDto, usuarioId: number): Promise<{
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
    tomar(id: number, usuarioId: number): Promise<{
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
    remove(id: number, usuarioId: number): Promise<{
        mensaje: string;
    }>;
}
