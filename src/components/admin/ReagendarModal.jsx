import { useEffect, useState } from "react";
import { collection, doc, updateDoc, deleteDoc, setDoc, getDocs, getDoc, query, where } from "firebase/firestore";
import { db } from "../../firebase";

const DIA_SEMANA = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];

function generarSlots(horaInicio, horaFin, duracionMin) {
  const slots = [];
  const [h, m] = horaInicio.split(":").map(Number);
  const [hf, mf] = horaFin.split(":").map(Number);
  let actual = h * 60 + m;
  const fin = hf * 60 + mf;
  while (actual + duracionMin <= fin) {
    const hh = String(Math.floor(actual / 60)).padStart(2, "0");
    const mm = String(actual % 60).padStart(2, "0");
    slots.push(`${hh}:${mm}`);
    actual += duracionMin;
  }
  return slots;
}

function ReagendarModal({ cita, onClose, onReagendada }) {
  const [config, setConfig] = useState(null);
  const [bloqueos, setBloqueos] = useState([]);
  const [nuevaFecha, setNuevaFecha] = useState(cita.fecha);
  const [slotsDisponibles, setSlotsDisponibles] = useState([]);
  const [nuevaHora, setNuevaHora] = useState("");
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const cargar = async () => {
      const snap = await getDoc(doc(db, "horario_general", "config"));
      if (snap.exists()) setConfig(snap.data());
      const bloqueosSnap = await getDocs(collection(db, "bloqueos"));
      setBloqueos(bloqueosSnap.docs.map((d) => d.data().fecha));
      setCargando(false);
    };
    cargar();
  }, []);

  useEffect(() => {
    const buscarSlots = async () => {
      if (!config || !nuevaFecha) return;

      const fecha = new Date(nuevaFecha + "T00:00:00");
      const diaKey = DIA_SEMANA[fecha.getDay()];
      if (!config.diasLaborales.includes(diaKey) || bloqueos.includes(nuevaFecha)) {
        setSlotsDisponibles([]);
        setErrorMsg("No hay atención disponible ese día.");
        return;
      }
      setErrorMsg("");

      const q = query(collection(db, "disponibilidad_ocupada"), where("fecha", "==", nuevaFecha));
      const snap = await getDocs(q);
      const ocupados = snap.docs
        .filter((d) => d.id !== cita.id) // no cuentes el horario actual de esta misma cita como "ocupado"
        .map((d) => d.data().hora);

      const todos = generarSlots(config.horaInicio, config.horaFin, config.duracionSesionMin);
      setSlotsDisponibles(todos.filter((s) => !ocupados.includes(s)));
    };
    buscarSlots();
  }, [config, nuevaFecha, bloqueos, cita.id]);

  const handleGuardar = async () => {
    if (!nuevaHora) {
      setErrorMsg("Selecciona un horario.");
      return;
    }
    setGuardando(true);
    try {
      await updateDoc(doc(db, "citas", cita.id), {
        fecha: nuevaFecha,
        hora: nuevaHora,
        estado: "pendiente"
      });

      await deleteDoc(doc(db, "disponibilidad_ocupada", cita.id));
      await setDoc(doc(db, "disponibilidad_ocupada", cita.id), {
        fecha: nuevaFecha,
        hora: nuevaHora
      });

      onReagendada();
      onClose();
    } catch (err) {
      setErrorMsg("Ocurrió un error al reagendar. Intenta de nuevo.");
    } finally {
      setGuardando(false);
    }
  };

  const hoyStr = new Date().toISOString().split("T")[0];

  return (
    <div className="reagendar-overlay" onClick={onClose}>
      <div className="reagendar-modal" onClick={(e) => e.stopPropagation()}>
        <h3 className="reagendar-titulo">Reagendar cita de {cita.nombrePaciente}</h3>
        <p className="reagendar-actual">
          Actualmente: {cita.fecha} a las {cita.hora}
        </p>

        {cargando ? (
          <p className="admin-loading-inline">Cargando...</p>
        ) : (
          <>
            <label className="admin-login-label">Nueva fecha</label>
            <input
              type="date"
              className="admin-login-input"
              min={hoyStr}
              value={nuevaFecha}
              onChange={(e) => {
                setNuevaFecha(e.target.value);
                setNuevaHora("");
              }}
            />

            {errorMsg && <p className="booking-error">{errorMsg}</p>}

            {slotsDisponibles.length > 0 && (
              <div className="booking-slots" style={{ marginTop: 16 }}>
                <p className="admin-login-label">Horarios disponibles</p>
                <div className="booking-slots-grid">
                  {slotsDisponibles.map((s) => (
                    <button
                      type="button"
                      key={s}
                      className={`booking-slot-btn ${nuevaHora === s ? "active" : ""}`}
                      onClick={() => setNuevaHora(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="reagendar-acciones">
              <button className="admin-logout-btn" onClick={onClose} disabled={guardando}>
                Cancelar
              </button>
              <button
                className="admin-login-btn admin-btn-inline"
                onClick={handleGuardar}
                disabled={guardando || !nuevaHora}
              >
                {guardando ? "Guardando..." : "Confirmar nuevo horario"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ReagendarModal;