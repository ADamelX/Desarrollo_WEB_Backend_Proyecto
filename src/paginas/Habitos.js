import { useState, useEffect } from "react";

const CLAVE_HABITOS = "vitahabits_habitos";
const CLAVE_MEDICAMENTOS = "vitahabits_medicamentos";

const hoyISO = () => new Date().toISOString().split("T")[0];

const diasEntre = (fechaA, fechaB) => {
  const msPorDia = 1000 * 60 * 60 * 24;
  return Math.round((new Date(fechaB) - new Date(fechaA)) / msPorDia);
};

// Catálogo
const HABITOS_PREDETERMINADOS = [
  { clave: "agua", nombre: "Tomar agua", icono: "💧", meta: 8, unidad: "vasos" },
  { clave: "correr", nombre: "Salir a correr", icono: "🏃", meta: 1, unidad: "vez" },
  { clave: "dormir", nombre: "Dormir 8 horas", icono: "😴", meta: 1, unidad: "vez" },
  { clave: "meditar", nombre: "Meditar", icono: "🧘", meta: 1, unidad: "sesión" },
];

function actualizarRachaAlCargar(habito) {
  if (!habito.ultimaFechaCompletado) return { ...habito, completadoHoy: false };
  const dias = diasEntre(habito.ultimaFechaCompletado, hoyISO());
  if (dias === 0) return { ...habito, completadoHoy: true };
  if (dias === 1) return { ...habito, completadoHoy: false, progreso: 0 };
  return { ...habito, completadoHoy: false, progreso: 0, racha: 0 };
}

function cargarHabitos() {
  const datos = localStorage.getItem(CLAVE_HABITOS);
  const habitos = datos ? JSON.parse(datos) : [];
  return habitos.map(actualizarRachaAlCargar);
}

function cargarMedicamentos() {
  const datos = localStorage.getItem(CLAVE_MEDICAMENTOS);
  return datos ? JSON.parse(datos) : [];
}

function crearHabito({ nombre, clave, meta, esPersonalizado }) {
  return {
    id: Date.now() + Math.random(),
    nombre,
    clave: clave || null,
    esPersonalizado,
    meta: Number(meta),
    historial: [],
    progreso: 0,
    racha: 0,
    mejorRacha: 0,
    ultimaFechaCompletado: null,
    completadoHoy: false,
  };
}

function Habitos() {
  const [habitos, setHabitos] = useState(cargarHabitos);
  const [medicamentos, setMedicamentos] = useState(cargarMedicamentos);

  const [nombreHabito, setNombreHabito] = useState("");
  const [metaHabito, setMetaHabito] = useState(1);

  const [nombreMed, setNombreMed] = useState("");
  const [nombreMarca, setNombreMarca] = useState("");//declarado
  const [frecuenciaHoras, setFrecuenciaHoras] = useState(8);
  const [horaMed, setHoraMed] = useState("08:00");
  const [cantidadPastillas, setCantidadPastillas] = useState(10);

  useEffect(() => {
    localStorage.setItem(CLAVE_HABITOS, JSON.stringify(habitos));
  }, [habitos]);

  useEffect(() => {
    localStorage.setItem(CLAVE_MEDICAMENTOS, JSON.stringify(medicamentos));
  }, [medicamentos]);

  // ---------- Hábitos predeterminados ----------
  const habitoActivo = (clave) => habitos.find((h) => h.clave === clave);

  const activarPredeterminado = (predet) => {
    if (habitoActivo(predet.clave)) return; // ya está activo
    setHabitos([
      ...habitos,
      crearHabito({
        nombre: `${predet.icono} ${predet.nombre}`,
        clave: predet.clave,
        meta: predet.meta,
        esPersonalizado: false,
      }),
    ]);
  };

  // Hábitos personalizados
  const agregarHabitoPersonalizado = (evento) => {
    evento.preventDefault();
    if (!nombreHabito.trim()) return;
    setHabitos([
      ...habitos,
      crearHabito({
        nombre: `🎯 ${nombreHabito}`,
        meta: metaHabito,
        esPersonalizado: true,
      }),
    ]);
    setNombreHabito("");
  };

  const incrementarProgreso = (id) => {
    setHabitos(
      habitos.map((h) => {
        if (h.id !== id) return h;
        const historial = h.historial || [];
        const progresoHoy = historial.filter((f) => f === hoyISO()).length;
        if (progresoHoy >= h.meta) return h;

        const nuevoProgreso = progresoHoy + 1;
        const seCompletaAhora = nuevoProgreso >= h.meta && !h.completadoHoy;

        return {
          ...h,
          historial: [...historial, hoyISO()],
          progreso: nuevoProgreso,
          completadoHoy: seCompletaAhora ? true : h.completadoHoy,
          racha: seCompletaAhora ? h.racha + 1 : h.racha,
          mejorRacha: seCompletaAhora ? Math.max(h.mejorRacha, h.racha + 1) : h.mejorRacha,
          ultimaFechaCompletado: seCompletaAhora ? hoyISO() : h.ultimaFechaCompletado,
        };
      })
    );
  };

  const eliminarHabito = (id) => {
    setHabitos(habitos.filter((h) => h.id !== id));
  };

  // ---------- Medicación ----------
  const dosisPorDia = 24 / Number(frecuenciaHoras);
  const duracionEstimadaDias = Math.ceil(Number(cantidadPastillas) / dosisPorDia) || 0;

  const agregarMedicamento = (evento) => {
    evento.preventDefault();
    if (!nombreMed.trim()) return;

    const fin = new Date();
    fin.setDate(fin.getDate() + duracionEstimadaDias);

    setMedicamentos([
      ...medicamentos,
      {
        id: Date.now(),
        nombre: nombreMed,
        marca: nombreMarca,
        frecuenciaHoras: Number(frecuenciaHoras),
        horaRecordatorio: horaMed,
        pastillasTotales: Number(cantidadPastillas),
        pastillasRestantes: Number(cantidadPastillas),
        fechaInicio: hoyISO(),
        fechaFin: fin.toISOString().split("T")[0],
        historialTomas: [],
      },
    ]);
    setNombreMed("");
    setNombreMarca("");
  };

  const marcarPastillaTomada = (id) => {
  setMedicamentos(
    medicamentos.map((m) =>
      m.id === id && m.pastillasRestantes > 0
        ? {
            ...m,
            pastillasRestantes: m.pastillasRestantes - 1,
            historialTomas: [...(m.historialTomas || []), new Date().toISOString()],
          }
        : m
    )
  );
};

  const eliminarMedicamento = (id) => {
    setMedicamentos(medicamentos.filter((m) => m.id !== id));
  };

  // ---------- Notificaciones ----------
  useEffect(() => {
    if (typeof Notification === "undefined") return;
    if (Notification.permission !== "granted") Notification.requestPermission();

    const intervalo = setInterval(() => {
      const ahora = new Date();
      const horaActual = `${String(ahora.getHours()).padStart(2, "0")}:${String(ahora.getMinutes()).padStart(2, "0")}`;

     medicamentos.forEach((m) => {
        if (m.pastillasRestantes <= 0) return;
        if (horaActual === m.horaRecordatorio && Notification.permission === "granted") {
          new Notification("Recordatorio de VitaHabits 💊", {
            body: `Es hora de tomar: ${m.nombre} (quedan ${m.pastillasRestantes})`,
          });
        }
      }
    );
     /*  medicamentos.forEach((m) => {
        m.pastillasRestantes <= 0
          ? null
          : (horaActual === m.horaRecordatorio && Notification.permission === "granted")
          ? new Notification("Recordatorio de VitaHabits", {
              body: `Es hora de tomar: ${m.nombre} (quedan ${m.pastillasRestantes})`,
            })
          : null;
      });*/
    }, 60000);

    return () => clearInterval(intervalo);
  }, [medicamentos]);

  return (
    <div className="habitos">
      <section className="contenedor-habitos">
        <h2>Hábitos predeterminados</h2>
        <p className="texto-ayuda">Actívalos con un clic, ya vienen con una meta sugerida.</p>

        <div className="grid-predeterminados">
          {HABITOS_PREDETERMINADOS.map((predet) => {
            const activo = habitoActivo(predet.clave);
            return (
              <div key={predet.clave} className="tarjeta-predeterminado">
                <span className="icono-predeterminado">{predet.icono}</span>
                <h4>{predet.nombre}</h4>
                <p>Meta: {predet.meta} {predet.unidad}</p>
                {activo ? (
                  <span className="etiqueta-activo">Activo · 🔥 {activo.racha}</span>
                ) : (
                  <button className="boton-primario" onClick={() => activarPredeterminado(predet)}>
                    Activar
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="contenedor-habitos">
        <h2>Hábitos personalizados</h2>
        <p className="texto-ayuda">Crea tus propias metas diarias.</p>

        <form onSubmit={agregarHabitoPersonalizado} className="form-habito">
          <label>
            Nombre del hábito
            <input
              type="text"
              placeholder="Ej. Leer 20 páginas"
              value={nombreHabito}
              onChange={(e) => setNombreHabito(e.target.value)}
            />
          </label>
          <label>
            Meta diaria (número de veces)
            <input
              type="number"
              min="1"
              value={metaHabito}
              onChange={(e) => setMetaHabito(e.target.value)}
            />
          </label>
          <button type="submit" className="boton-primario">Agregar</button>
        </form>

        <ul className="lista-habitos">
          {habitos.filter((h) => h.esPersonalizado).map((h) => (
            <li key={h.id} className="tarjeta-habito">
              <div>
                <h3>{h.nombre}</h3>
                <p>{h.progreso} / {h.meta}</p>
                <p>🔥 Racha: {h.racha} días (mejor: {h.mejorRacha})</p>
              </div>
              <div className="acciones-habito">
                <button onClick={() => incrementarProgreso(h.id)} disabled={h.progreso >= h.meta}>+1</button>
                <button onClick={() => eliminarHabito(h.id)}>Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Progreso de predeterminados activos*/}
      <ul className="lista-habitos">
        {habitos.filter((h) => !h.esPersonalizado).map((h) => (
          <li key={h.id} className="tarjeta-habito">
            <div>
              <h3>{h.nombre}</h3>
              <p>🔥 Racha: {h.racha} días (mejor: {h.mejorRacha})</p>

              <div className="fila-vasos">
                {Array.from({ length: h.meta }).map((_, indice) => {
                  const tomado = indice < h.progreso;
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
        </div>
        <button onClick={() => eliminarHabito(h.id)}>Eliminar</button>
      </li>
        ))}
      </ul>

      {/* Medicación*/}
      <section className="contenedor-habitos seccion-medicacion">
        <h2>Mediccación</h2>
        <p className="texto-ayuda">
          Indica la frecuencia y cuántas pastillas tiene el tratamiento completo —
          calculamos la duración automáticamente.
        </p>

        <form onSubmit={agregarMedicamento} className="form-habito">
          <label>
            Nombre del medicamento o vitamina
            <input
              type="text"
              placeholder="Ej. Vitamina D"
              value={nombreMed}
              onChange={(e) => setNombreMed(e.target.value)}
            />
          </label>
          /*lo agregado*/
          <label>
            Marca del medicamento
            <input
              type="text"
              placeholder="Ej. Bago"
              value={nombreMarca}
              onChange={(e) => setNombreMarca(e.target.value)}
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
              value={cantidadPastillas}
              onChange={(e) => setCantidadPastillas(e.target.value)}
            />
          </label>

          <p className="texto-ayuda">
            Con esta frecuencia, el tratamiento durará aprox. <strong>{duracionEstimadaDias} días</strong>.
          </p>

          <button type="submit" className="boton-primario">Agregar medicamento</button>
        </form>

        <ul className="lista-habitos">
          {medicamentos.map((m) => (
            <li key={m.id} className="tarjeta-habito">
              <div>
                <h3>{m.nombre} 💊</h3>
                <p>Cada {m.frecuenciaHoras}h, a las {m.horaRecordatorio}</p>
                <p>Quedan {m.pastillasRestantes} de {m.pastillasTotales} pastillas</p>
                <p>Termina: {m.fechaFin}</p>
               
              {m.historialTomas?.length > 0 && (
                <p className="texto-ayuda">
                  Última toma: {new Date(m.historialTomas[m.historialTomas.length - 1]).toLocaleString()}
                </p>
              )}
              </div>
              <div className="acciones-habito">
                <button onClick={() => marcarPastillaTomada(m.id)} disabled={m.pastillasRestantes <= 0}>
                  Marcar tomada
                </button>
                <button onClick={() => eliminarMedicamento(m.id)}>Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default Habitos;