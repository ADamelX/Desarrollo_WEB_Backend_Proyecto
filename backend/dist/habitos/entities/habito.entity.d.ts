import type { Relation } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';
import { RegistroHabito } from './registro-habito.entity.js';
export declare class Habito {
    id: number;
    nombre: string;
    clave: string | null;
    esPersonalizado: boolean;
    meta: number;
    racha: number;
    mejorRacha: number;
    ultimaFechaCompletado: string | null;
    activo: boolean;
    creadoEn: Date;
    usuario: Relation<Usuario>;
    registros: Relation<RegistroHabito[]>;
}
