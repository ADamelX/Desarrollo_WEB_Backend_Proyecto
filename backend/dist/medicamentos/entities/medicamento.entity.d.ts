import type { Relation } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';
import { TomaMedicamento } from './toma-medicamento.entity.js';
export declare class Medicamento {
    id: number;
    nombre: string;
    marca: string;
    frecuenciaHoras: number;
    horaRecordatorio: string;
    pastillasTotales: number;
    pastillasRestantes: number;
    fechaInicio: string;
    fechaFin: string;
    activo: boolean;
    creadoEn: Date;
    usuario: Relation<Usuario>;
    tomas: Relation<TomaMedicamento[]>;
}
