// src/entorno.ts
// Revisa que existan las variables obligatorias ANTES de arrancar la aplicación
export function validarEntorno() {
  const obligatorias = ['JWT_SECRET'];
  if (process.env.NODE_ENV === 'production') {
    obligatorias.push('DB_HOST', 'DB_USER', 'DB_PASSWORD', 'FRONTEND_URL');
  }

  const faltan = obligatorias.filter((nombre) => !process.env[nombre]);
  if (faltan.length > 0) {
    throw new Error(`Faltan variables de entorno obligatorias: ${faltan.join(', ')}`);
  }
  if ((process.env.JWT_SECRET ?? '').length < 32) {
    throw new Error('JWT_SECRET debe tener al menos 32 caracteres');
  }
}