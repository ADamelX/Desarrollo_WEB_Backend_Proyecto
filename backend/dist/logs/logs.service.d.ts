import { Repository } from 'typeorm';
import { LogAcceso } from './entities/log-acceso.entity.js';
export declare class LogsService {
    private repositorio;
    constructor(repositorio: Repository<LogAcceso>);
    registrar(datos: {
        correo: string;
        usuarioId: number | null;
        evento: string;
        ip: string;
        navegador: string;
    }): Promise<LogAcceso>;
    findAll(): Promise<LogAcceso[]>;
}
