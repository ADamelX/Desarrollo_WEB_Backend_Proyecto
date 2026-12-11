import { Repository } from 'typeorm';
import { Habito } from './entities/habito.entity.js';
import { RegistroHabito } from './entities/registro-habito.entity.js';
import { CreateHabitoDto } from './dto/create-habito.dto.js';
import { UpdateHabitoDto } from './dto/update-habito.dto.js';
export declare class HabitosService {
    private repositorio;
    private registros;
    constructor(repositorio: Repository<Habito>, registros: Repository<RegistroHabito>);
    private aRespuesta;
    private findPropio;
    private diaAnterior;
    findAll(usuarioId: number): Promise<{
        id: number;
        nombre: string;
        clave: string | null;
        esPersonalizado: boolean;
        meta: number;
        racha: number;
        mejorRacha: number;
        ultimaFechaCompletado: string | null;
        creadoEn: Date;
        historial: string[];
    }[]>;
    findOne(id: number, usuarioId: number): Promise<{
        id: number;
        nombre: string;
        clave: string | null;
        esPersonalizado: boolean;
        meta: number;
        racha: number;
        mejorRacha: number;
        ultimaFechaCompletado: string | null;
        creadoEn: Date;
        historial: string[];
    }>;
    create(dto: CreateHabitoDto, usuarioId: number): Promise<{
        id: number;
        nombre: string;
        clave: string | null;
        esPersonalizado: boolean;
        meta: number;
        racha: number;
        mejorRacha: number;
        ultimaFechaCompletado: string | null;
        creadoEn: Date;
        historial: string[];
    }>;
    update(id: number, dto: UpdateHabitoDto, usuarioId: number): Promise<{
        id: number;
        nombre: string;
        clave: string | null;
        esPersonalizado: boolean;
        meta: number;
        racha: number;
        mejorRacha: number;
        ultimaFechaCompletado: string | null;
        creadoEn: Date;
        historial: string[];
    }>;
    remove(id: number, usuarioId: number): Promise<{
        mensaje: string;
    }>;
    marcar(id: number, fecha: string, usuarioId: number): Promise<{
        id: number;
        nombre: string;
        clave: string | null;
        esPersonalizado: boolean;
        meta: number;
        racha: number;
        mejorRacha: number;
        ultimaFechaCompletado: string | null;
        creadoEn: Date;
        historial: string[];
    }>;
}
