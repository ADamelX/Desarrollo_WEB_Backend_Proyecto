import type { Relation } from 'typeorm';
import { Medicamento } from './medicamento.entity.js';
export declare class TomaMedicamento {
    id: number;
    fechaHora: Date;
    medicamento: Relation<Medicamento>;
}
