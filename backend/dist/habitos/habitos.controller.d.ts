import { HabitosService } from './habitos.service.js';
import { CreateHabitoDto } from './dto/create-habito.dto.js';
import { UpdateHabitoDto } from './dto/update-habito.dto.js';
import { MarcarHabitoDto } from './dto/marcar-habito.dto.js';
import type { PeticionAutenticada } from '../auth/tipos.js';
export declare class HabitosController {
    private readonly habitosService;
    constructor(habitosService: HabitosService);
    findAll(request: PeticionAutenticada): Promise<{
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
    findOne(id: string, request: PeticionAutenticada): Promise<{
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
    create(dto: CreateHabitoDto, request: PeticionAutenticada): Promise<{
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
    update(id: string, dto: UpdateHabitoDto, request: PeticionAutenticada): Promise<{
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
    remove(id: string, request: PeticionAutenticada): Promise<{
        mensaje: string;
    }>;
    marcar(id: string, dto: MarcarHabitoDto, request: PeticionAutenticada): Promise<{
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
