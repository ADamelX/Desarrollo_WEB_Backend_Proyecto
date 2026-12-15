export declare class CorreoService {
    private readonly logger;
    enviar(destino: string, asunto: string, html: string): Promise<void>;
}
