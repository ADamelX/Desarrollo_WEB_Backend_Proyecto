import type { Request } from 'express';
export type PeticionAutenticada = Request & {
    user: {
        id: number;
        correo: string;
        rol: string;
    };
};
