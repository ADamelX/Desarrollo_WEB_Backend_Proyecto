import { LogsService } from './logs.service.js';
export declare class LogsController {
    private readonly logsService;
    constructor(logsService: LogsService);
    findAll(): Promise<import("./entities/log-acceso.entity.js").LogAcceso[]>;
}
