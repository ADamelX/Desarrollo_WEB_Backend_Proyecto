export declare class CaptchaService {
    private retos;
    generar(): {
        id: `${string}-${string}-${string}-${string}-${string}`;
        pregunta: string;
    };
    validar(id: string, respuesta: string): boolean;
}
