import { useEffect, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { DIAS_ORDENADOS, horarioDefault } from "../../utils/horarios";

function HorarioGeneral() {
  const [dias, setDias] = useState(null);
  const [duracionSesionMin, setDuracionSesionMin] = useState(60);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const cargar = async () => {
      const ref = doc(db, "horario_general", "config");
      const snap = await getDoc(ref);
      if (snap.exists() && snap.data().dias) {
        setDias(snap.data().dias);
        setDuracionSesionMin(snap.data().duracionSesionMin || 60);
      } else {
        const def = horarioDefault();
        setDias(def.dias);
        setDuracionSesionMin(def.duracionSesionMin);
      }
      setCargando(false);
    };
    cargar();
  }, []);

  const actualizarDia = (key, cambios) => {
    setDias((prev) => ({ ...prev, [key]: { ...prev[key], ...cambios } }));
  };

  const toggleModalidad = (key, modalidad) => {
    setDias((prev) => {
      const actuales = prev[key].modalidades;
      const nuevas = actuales.includes(modalidad)
        ? actuales.filter((m) => m !== modalidad)
        : [...actuales, modalidad];
      return { ...prev, [key]: { ...prev[key], modalidades: nuevas } };
    });
  };

  const agregarDescanso = (key) => {
    setDias((prev) => ({
      ...prev,
      [key]: { ...prev[key], descansos: [...prev[key].descansos, { inicio: "14:00", fin: "15:00" }] }
    }));
  };

  const actualizarDescanso = (key, idx, campo, valor) => {
    setDias((prev) => {
      const descansos = [...prev[key].descansos];
      descansos[idx] = { ...descansos[idx], [campo]: valor };
      return { ...prev, [key]: { ...prev[key], descansos } };
    });
  };

  const quitarDescanso = (key, idx) => {
    setDias((prev) => {
      const descansos = prev[key].descansos.filter((_, i) => i !== idx);
      return { ...prev, [key]: { ...prev[key], descansos } };
    });
  };

  const handleGuardar = async () => {
    setGuardando(true);
    setMensaje("");
    try {
      await setDoc(doc(db, "horario_general", "config"), {
        dias,
        duracionSesionMin: Number(duracionSesionMin)
      });
      setMensaje("Guardado correctamente.");
    } catch (err) {
      setMensaje("Ocurrió un error al guardar.");
    } finally {
      setGuardando(false);
    }
  };

  if (cargando || !dias) return <p className="admin-loading-inline">Cargando horario...</p>;

  return (
    <div className="admin-section">
      <h2 className="admin-section-title">Horario general</h2>
      <p className="admin-section-desc">
        Configura cada día por separado: activa o desactiva el día, define su horario, qué
        modalidad aceptas, y agrega descansos (como la hora de comida) en los que no se
        podrán agendar citas.
      </p>

      <label className="admin-login-label">Duración por sesión (aplica a todos los días)</label>
      <select
        className="admin-login-input"
        style={{ maxWidth: 220, marginBottom: 24 }}
        value={duracionSesionMin}
        onChange={(e) => setDuracionSesionMin(e.target.value)}
      >
        <option value={30}>30 minutos</option>
        <option value={45}>45 minutos</option>
        <option value={60}>60 minutos</option>
        <option value={90}>90 minutos</option>
      </select>

      {DIAS_ORDENADOS.map(({ key, label }) => {
        const dia = dias[key];
        return (
          <div key={key} className="horario-dia-card">
            <div className="horario-dia-header">
              <label className="horario-dia-toggle">
                <input
                  type="checkbox"
                  checked={dia.activo}
                  onChange={(e) => actualizarDia(key, { activo: e.target.checked })}
                />
                <span>{label}</span>
              </label>
              {!dia.activo && <span className="horario-dia-badge-inactivo">No atiendes</span>}
            </div>

            {dia.activo && (
              <div className="horario-dia-body">
                <div className="admin-form-row">
                  <div>
                    <label className="admin-login-label">Hora inicio</label>
                    <input
                      type="time"
                      className="admin-login-input"
                      value={dia.horaInicio}
                      onChange={(e) => actualizarDia(key, { horaInicio: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="admin-login-label">Hora fin</label>
                    <input
                      type="time"
                      className="admin-login-input"
                      value={dia.horaFin}
                      onChange={(e) => actualizarDia(key, { horaFin: e.target.value })}
                    />
                  </div>
                </div>

                <label className="admin-login-label">Modalidad permitida</label>
                <div className="horario-modalidad-chips">
                  {["Presencial", "Online"].map((m) => (
                    <label key={m} className={`admin-dia-chip ${dia.modalidades.includes(m) ? "active" : ""}`}>
                      <input
                        type="checkbox"
                        checked={dia.modalidades.includes(m)}
                        onChange={() => toggleModalidad(key, m)}
                      />
                      {m}
                    </label>
                  ))}
                </div>

                <label className="admin-login-label" style={{ marginTop: 14 }}>
                  Descansos (ej. hora de comida)
                </label>
                {dia.descansos.length === 0 && (
                  <p className="admin-section-desc" style={{ marginBottom: 8 }}>Sin descansos configurados.</p>
                )}
                {dia.descansos.map((d, idx) => (
                  <div key={idx} className="horario-descanso-row">
                    <input
                      type="time"
                      className="admin-login-input"
                      value={d.inicio}
                      onChange={(e) => actualizarDescanso(key, idx, "inicio", e.target.value)}
                    />
                    <span>a</span>
                    <input
                      type="time"
                      className="admin-login-input"
                      value={d.fin}
                      onChange={(e) => actualizarDescanso(key, idx, "fin", e.target.value)}
                    />
                    <button
                      type="button"
                      className="admin-list-delete"
                      onClick={() => quitarDescanso(key, idx)}
                    >
                      Quitar
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className="admin-btn-reagendar"
                  style={{ marginTop: 8 }}
                  onClick={() => agregarDescanso(key)}
                >
                  + Agregar descanso
                </button>
              </div>
            )}
          </div>
        );
      })}

      <button className="admin-login-btn admin-btn-inline" onClick={handleGuardar} disabled={guardando} style={{ marginTop: 20 }}>
        {guardando ? "Guardando..." : "Guardar horario"}
      </button>

      {mensaje && <p className="admin-section-mensaje">{mensaje}</p>}
    </div>
  );
}

export default HorarioGeneral;