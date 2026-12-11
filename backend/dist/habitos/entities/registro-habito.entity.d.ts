import type { Relation } from 'typeorm';
import { Habito } from './habito.entity.js';
export declare class RegistroHabito {
    id: number;
    fecha: string;
    creadoEn: Date;
    habito: Relation<Habito>;
}
