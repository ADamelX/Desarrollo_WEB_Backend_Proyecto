export declare class Usuario {
    id: number;
    nombre: string;
    correo: string;
    contrasena: string;
    rol: string;
    intentosFallidos: number;
    bloqueadoHasta: Date | null;
    tokenRecuperacion: string | null;
    tokenExpira: Date | null;
    activo: boolean;
    creadoEn: Date;
}
