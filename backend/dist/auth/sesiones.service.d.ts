export declare class SesionesService {
    private revocados;
    revocar(token: string, vence: number): void;
    estaRevocado(token: string): boolean;
}
