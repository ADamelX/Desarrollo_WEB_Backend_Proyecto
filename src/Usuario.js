
const CLAVE_USUARIO = "vitahabits_usuario";

export function guardarUsuario(usuario) {
  localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
}

export function obtenerUsuario() {
  const datos = localStorage.getItem(CLAVE_USUARIO);
  return datos ? JSON.parse(datos) : null;
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE_USUARIO);
}