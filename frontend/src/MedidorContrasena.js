// src/MedidorContrasena.js

// Reglas compartidas para registro y restablecimiento.
export function nivelContrasena(contrasena) {
  let puntos = 0;

  if (contrasena.length >= 8) puntos++;
  if (contrasena.length >= 12) puntos++;
  if (/[a-z]/.test(contrasena) && /[A-Z]/.test(contrasena)) puntos++;
  if (/\d/.test(contrasena)) puntos++;
  if (/[^A-Za-z0-9]/.test(contrasena)) puntos++;

  if (puntos <= 2) return "debil";
  if (puntos <= 4) return "intermedio";
  return "fuerte";
}

const CLASES = {
  debil: "debil",
  intermedio: "intermedio",
  fuerte: "fuerte",
};

function MedidorContrasena({ contrasena }) {
  if (!contrasena) return null;

  const nivel = nivelContrasena(contrasena);

  return (
    <div className={`medidor medidor-${CLASES[nivel]}`}>
      <div className="medidor-barra"><span /></div>
      <small>Contraseña {nivel === "debil" ? "débil" : nivel}</small>
    </div>
  );
}

export default MedidorContrasena;