// La clave NO tiene valor por defecto: tiene que venir de la variable de entorno JWT_SECRET
// (entorno.ts comprueba que exista antes de arrancar la aplicación)
export const JWT_SECRET = process.env.JWT_SECRET as string;