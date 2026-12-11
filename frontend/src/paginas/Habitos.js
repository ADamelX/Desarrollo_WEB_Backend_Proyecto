// src/paginas/Habitos.js
import { useState, useEffect } from "react";
import api, { mensajeError } from "../api";
import { useDatos } from "../useDatos";
import "../estilos/habitos.css";
import aguaImg from "../imagenes/agua.png";
import pastillasImg from "../imagenes/pastillas.png";
import trofeoImg from "../imagenes/trofeo.png";

// Fecha local AAAA-MM-DD (toISOString usa hora UTC y adelantaría el día por la noche)
const aFechaLocal = (fecha) => fecha.toLocaleDateString("en-CA");
const hoyISO = () => aFechaLocal(new Date());

// Catálogo de hábitos predeterminados.
// "imagen": null muestra el emoji. "color": el color neón de la tarjeta.
export const HABITOS_PREDETERMINADOS = [
  { clave: "agua", nombre: "Tomar agua", icono: "💧", imagen: aguaImg, color: "#3aa8ff", meta: 8, unidad: "vasos" },
  { clave: "correr", nombre: "Salir a correr", icono: "🏃", imagen: null, color: "#ff8a4c", meta: 1, unidad: "vez" },
  { clave: "dormir", nombre: "Dormir 8 horas", icono: "😴", imagen: null, color: "#4ee38a", meta: 1, unidad: "vez" },
  { clave: "meditar", nombre: "Meditar", icono: "🧘", imagen: null, color: "#2fd9e8", meta: 1, unidad: "sesión" },
];

// Cuántas veces se marcó un hábito hoy
const progresoDeHoy = (h) => h.historial.filter((f) => f === hoyISO()).length;

function Habitos() {
  // Los datos vienen del backend (hook propio)
  const { habitos, medicamentos, error, recargar } = useDatos();
  const [errorApi, setErrorApi] = useState("");

  // Formulario de hábito personalizado
  const [nombreHabito, setNombreHabito] = useState("");
  const [metaHabito, setMetaHabito] = useState(1);
  const [errorHabito, setErrorHabito] = useState("");

  // Formulario de medicación
  const [nombreMed, setNombreMed] = useState("");
  const [marcaMed, setMarcaMed] = useState("");
  const [frecuenciaHoras, setFrecuenciaHoras] = useState(8);
  const [horaMed, setHoraMed] = useState("08:00");
  const [cantidadPastillas, setCantidadPastillas] = useState(10);
  const [errorMed, setErrorMed] = useState("");

  // Hace una petición al backend y luego vuelve a cargar la lista.
  // Devuelve true si salió bien.
  const ejecutar = async (peticion) => {
    try {
      await peticion();
      setErrorApi("");
      await recargar();
      return true;
    } catch (e) {
      setErrorApi(mensajeError(e));
      return false;
    }
  };

  // ---------- Hábitos ----------
  const habitoActivo = (clave) => habitos.find((h) => h.clave === clave);

  const activarPredeterminado = (predet) => {
    if (habitoActivo(predet.clave)) return;
    ejecutar(() =>
      api.post("/habitos", {
        nombre: `${predet.icono} ${predet.nombre}`,
        clave: predet.clave,
        meta: predet.meta,
      })
    );
  };

  const agregarHabitoPersonalizado = async (evento) => {
    evento.preventDefault();
    const meta = Number(metaHabito);

    if (!nombreHabito.trim()) {
      setErrorHabito("Escribe un nombre para el hábito.");
      return;
    }
    if (!Number.isInteger(meta) || meta < 1 || meta > 50) {
      setErrorHabito("La meta debe ser un número entero entre 1 y 50.");
      return;
    }

    const ok = await ejecutar(() => api.post("/habitos", { nombre: nombreHabito.trim(), meta }));
    if (ok) {
      setNombreHabito("");
      setMetaHabito(1);
      setErrorHabito("");
    }
  };

  const incrementarProgreso = (id) => {
    ejecutar(() => api.post(`/habitos/${id}/marcar`, { fecha: hoyISO() }));
  };

  // UPDATE del CRUD: cambia la meta diaria de un hábito
  const editarMeta = async (habito) => {
    const texto = window.prompt(`Nueva meta diaria para "${habito.nombre}" (1 a 50):`, habito.meta);
    if (texto === null) return; // canceló

    const meta = Number(texto);
    if (!Number.isInteger(meta) || meta < 1 || meta > 50) {
      setErrorApi("La meta debe ser un número entero entre 1 y 50.");
      return;
    }
    ejecutar(() => api.patch(`/habitos/${habito.id}`, { meta }));
  };

  // DELETE lógico: el backend solo marca el hábito como inactivo
  const eliminarHabito = (id) => {
    if (!window.confirm("¿Eliminar este hábito?")) return;
    ejecutar(() => api.delete(`/habitos/${id}`));
  };

  // ---------- Medicación ----------
  const dosisPorDia = 24 / Number(frecuenciaHoras);
  const duracionEstimadaDias = Math.ceil(Number(cantidadPastillas) / dosisPorDia) || 0;

  const agregarMedicamento = async (evento) => {
    evento.preventDefault();
    const cantidad = Number(cantidadPastillas);

    if (!nombreMed.trim()) {
      setErrorMed("Escribe el nombre del medicamento o vitamina.");
      return;
    }
    if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 500) {
      setErrorMed("La cantidad de pastillas debe ser un número entero entre 1 y 500.");
      return;
    }

    const ok = await ejecutar(() =>
      api.post("/medicamentos", {
        nombre: nombreMed.trim(),
        marca: marcaMed.trim(),
        frecuenciaHoras: Number(frecuenciaHoras),
        horaRecordatorio: horaMed,
        pastillasTotales: cantidad,
        fechaInicio: hoyISO(),
      })
    );
    if (ok) {
      setNombreMed("");
      setMarcaMed("");
      setCantidadPastillas(10);
      setErrorMed("");
    }
  };

  const marcarPastillaTomada = (id) => {
    ejecutar(() => api.post(`/medicamentos/${id}/tomar`));
  };

  const eliminarMedicamento = (id) => {
    if (!window.confirm("¿Eliminar este medicamento?")) return;
    ejecutar(() => api.delete(`/medicamentos/${id}`));
  };

  // ---------- Notificaciones de medicación ----------
  useEffect(() => {
    if (typeof Notification === "undefined") return;
    if (Notification.permission !== "granted") Notification.requestPermission();

    const intervalo = setInterval(() => {
      const ahora = new Date();
      const horaActual = `${String(ahora.getHours()).padStart(2, "0")}:${String(
        ahora.getMinutes()
      ).padStart(2, "0")}`;

      medicamentos.forEach((m) => {
        if (m.pastillasRestantes <= 0) return;
        if (horaActual === m.horaRecordatorio && Notification.permission === "granted") {
          new Notification("Recordatorio de VitaHabits 💊", {
            body: `Es hora de tomar: ${m.nombre} (quedan ${m.pastillasRestantes})`,
          });
        }
      });
    }, 60000);

    return () => clearInterval(intervalo);
  }, [medicamentos]);

  return (
    <div className="habitos">
      {(errorApi || error) && <p className="hab-aviso-api">⚠️ {errorApi || error}</p>}

      {/* ================= HÁBITOS PREDETERMINADOS ================= */}
      <section className="hab-seccion">
        <h2 className="hab-titulo">Hábitos predeterminados</h2>
        <p className="texto-ayuda">Actívalos con un clic, ya vienen con una meta sugerida.</p>

        <div className="hab-catalogo">
          {HABITOS_PREDETERMINADOS.map((predet) => {
            const activo = habitoActivo(predet.clave);
            return (
              <div key={predet.clave} className="hab-pred" style={{ "--neon": predet.color }}>
                <div className="hab-pred-media">
                  {predet.imagen ? (
                    <img src={predet.imagen} alt={predet.nombre} />
                  ) : (
                    <span>{predet.icono}</span>
                  )}
                </div>
                <h4>{predet.nombre}</h4>
                <p>Meta: {predet.meta} {predet.unidad}</p>

                {activo ? (
                  <span className="hab-pill-activo">Activo • {activo.racha}</span>
                ) : (
                  <button className="hab-btn-neon" onClick={() => activarPredeterminado(predet)}>
                    Activar
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= HÁBITOS PERSONALIZADOS ================= */}
      <section className="hab-seccion">
        <div className="hab-panel hab-panel-neon">
          <h2 className="hab-titulo">Hábitos personalizados</h2>
          <p className="texto-ayuda">Crea tus propias metas diarias.</p>

          <form onSubmit={agregarHabitoPersonalizado} className="hab-form">
            <label>
              Nombre del hábito
              <input
                type="text"
                placeholder="Ej. Leer 20 páginas"
                maxLength={40}
                value={nombreHabito}
                onChange={(e) => setNombreHabito(e.target.value)}
              />
            </label>
            <label>
              Meta diaria (número de veces)
              <input
                type="number"
                min="1"
                max="50"
                value={metaHabito}
                onChange={(e) => setMetaHabito(e.target.value)}
              />
            </label>

            {errorHabito && <p className="hab-error">{errorHabito}</p>}

            <button type="submit" className="hab-btn-grande">Agregar +</button>
          </form>
        </div>
      </section>

      {/* ================= MIS HÁBITOS ACTIVOS ================= */}
      <section className="hab-seccion">
        <h2 className="hab-titulo">
          Mis hábitos activos <span className="hab-contador">{habitos.length}</span>
        </h2>

        {habitos.length === 0 ? (
          <div className="hab-vacio">
            <span>🌱</span>
            Aún no tienes hábitos activos. Activa uno del catálogo o crea el tuyo.
          </div>
        ) : (
          <ul className="hab-lista">
            {habitos.map((h) => {
              const predet = HABITOS_PREDETERMINADOS.find((p) => p.clave === h.clave);
              const hecho = progresoDeHoy(h);
              const completo = hecho >= h.meta;
              const porcentaje = Math.min(100, (hecho / h.meta) * 100);

              return (
                <li
                  key={h.id}
                  className={`hab-activo ${completo ? "completo" : ""}`}
                  style={{ "--neon": predet ? predet.color : "#4ee3ab" }}
                >
                  <div className="hab-media">
                    {predet?.imagen ? (
                      <img src={predet.imagen} alt="" />
                    ) : predet ? (
                      <span>{predet.icono}</span>
                    ) : (
                      <img src={trofeoImg} alt="" />
                    )}
                  </div>

                  <div className="hab-activo-info">
                    <h3>{predet ? predet.nombre : h.nombre}</h3>
                    <p className="hab-racha">
                      🔥 Racha: {h.racha} {h.racha === 1 ? "día" : "días"} (mejor: {h.mejorRacha})
                    </p>

                    {h.esPersonalizado && (
                      <button className="hab-btn-editar" onClick={() => editarMeta(h)}>
                        ✏️ Cambiar meta
                      </button>
                    )}

                    {h.clave === "agua" ? (
                      <div className="vasos">
                        {Array.from({ length: h.meta }).map((_, indice) => {
                          const tomado = indice < hecho;
                          return (
                            <button
                              key={indice}
                              className={`vaso ${tomado ? "vaso-tomado" : ""}`}
                              onClick={() => incrementarProgreso(h.id)}
                              disabled={tomado}
                              title={tomado ? "Ya tomado" : "Marcar como tomado"}
                            >
                              💧
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="hab-progreso">
                        <div className="hab-barra">
                          <div className="hab-barra-relleno" style={{ width: `${porcentaje}%` }} />
                        </div>
                        <small>{hecho}/{h.meta}</small>
                        {!completo && (
                          <button className="hab-btn-mas" onClick={() => incrementarProgreso(h.id)}>
                            +1
                          </button>
                        )}
                      </div>
                    )}

                    {completo && <span className="hab-chip-ok">✓ Completado hoy</span>}
                  </div>

                  <button className="hab-btn-eliminar" onClick={() => eliminarHabito(h.id)}>
                    🗑 Eliminar
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* ================= GESTIÓN DE MEDICACIÓN ================= */}
      <section className="hab-seccion">
        <div className="hab-panel">
          <h2 className="hab-titulo">Gestión de medicación</h2>
          <p className="texto-ayuda">
            Indica la frecuencia y cuántas pastillas tiene el tratamiento completo: calculamos la
            duración automáticamente.
          </p>

          <form onSubmit={agregarMedicamento} className="hab-form">
            <label>
              Nombre del medicamento o vitamina
              <input
                type="text"
                placeholder="Ej. Vitamina D"
                maxLength={50}
                value={nombreMed}
                onChange={(e) => setNombreMed(e.target.value)}
              />
            </label>
            <label>
              Marca del medicamento
              <input
                type="text"
                placeholder="Ej. Bago"
                maxLength={50}
                value={marcaMed}
                onChange={(e) => setMarcaMed(e.target.value)}
              />
            </label>
            <label>
              ¿Cada cuánto se toma?
              <select value={frecuenciaHoras} onChange={(e) => setFrecuenciaHoras(e.target.value)}>
                <option value={24}>Una vez al día</option>
                <option value={12}>Cada 12 horas</option>
                <option value={8}>Cada 8 horas</option>
                <option value={6}>Cada 6 horas</option>
              </select>
            </label>
            <label>
              Hora del primer recordatorio del día
              <input type="time" value={horaMed} onChange={(e) => setHoraMed(e.target.value)} />
            </label>
            <label>
              Cantidad total de pastillas del tratamiento
              <input
                type="number"
                min="1"
                max="500"
                value={cantidadPastillas}
                onChange={(e) => setCantidadPastillas(e.target.value)}
              />
            </label>

            <p className="hab-nota">
              Con esta frecuencia, el tratamiento durará aprox. <strong>{duracionEstimadaDias} días</strong>.
            </p>

            {errorMed && <p className="hab-error">{errorMed}</p>}

            <button type="submit" className="hab-btn-grande">Agregar medicamento</button>
          </form>

          {medicamentos.length > 0 && (
            <ul className="hab-lista hab-lista-med">
              {medicamentos.map((m) => {
                const tomadas = m.pastillasTotales - m.pastillasRestantes;
                const porcentaje = (tomadas / m.pastillasTotales) * 100;
                const terminado = m.pastillasRestantes <= 0;
                const ultimaToma = m.historialTomas.length
                  ? new Date(m.historialTomas[m.historialTomas.length - 1]).toLocaleString()
                  : null;

                return (
                  <li key={m.id} className={`hab-med ${terminado ? "completo" : ""}`}>
                    <img src={pastillasImg} alt="" className="hab-med-img" />

                    <div className="hab-med-info">
                      <h3>
                        {m.nombre}
                        {m.marca && <span className="hab-marca"> · {m.marca}</span>}
                      </h3>
                      <p>Cada {m.frecuenciaHoras}h, a las {m.horaRecordatorio}</p>

                      <div className="hab-progreso">
                        <div className="hab-barra">
                          <div className="hab-barra-relleno" style={{ width: `${porcentaje}%` }} />
                        </div>
                        <small>Quedan {m.pastillasRestantes} de {m.pastillasTotales}</small>
                      </div>

                      <p>Termina: {m.fechaFin}</p>
                      {ultimaToma && <p>Última toma: {ultimaToma}</p>}
                      {terminado && <span className="hab-chip-ok">✓ Tratamiento completado</span>}
                    </div>

                    <div className="hab-med-acciones">
                      <button
                        className="hab-btn-tomada"
                        onClick={() => marcarPastillaTomada(m.id)}
                        disabled={terminado}
                      >
                        ✓ Marcar tomada
                      </button>
                      <button className="hab-btn-eliminar" onClick={() => eliminarMedicamento(m.id)}>
                        🗑 Eliminar
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}

export default Habitos;