import type { Request } from 'express';
export type PeticionAutenticada = Request & {
    token: string;
    user: {
        id: number;
        correo: string;
        rol: string;
        exp: number;
    };
};
