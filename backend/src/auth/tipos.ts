// src/auth/tipos.ts
import type { Request } from 'express';

// Petición que ya pasó por el AuthGuard: trae los datos del token en request.user
export type PeticionAutenticada = Request & {
  token: string;
  user: { id: number; correo: string; rol: string; exp: number };
};