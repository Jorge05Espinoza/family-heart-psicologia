import { useEffect, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";

const DIAS = [
  { key: "lunes", label: "Lunes" },
  { key: "martes", label: "Martes" },
  { key: "miercoles", label: "Miércoles" },
  { key: "jueves", label: "Jueves" },
  { key: "viernes", label: "Viernes" },
  { key: "sabado", label: "Sábado" },
  { key: "domingo", label: "Domingo" }
];

function HorarioGeneral() {
  const [diasLaborales, setDiasLaborales] = useState(["lunes", "martes", "miercoles", "jueves", "viernes"]);
  const [horaInicio, setHoraInicio] = useState("09:00");
  const [horaFin, setHoraFin] = useState("18:00");
  const [duracionSesionMin, setDuracionSesionMin] = useState(60);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const cargar = async () => {
      const ref = doc(db, "horario_general", "config");
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data();
        setDiasLaborales(data.diasLaborales || []);
        setHoraInicio(data.horaInicio || "09:00");
        setHoraFin(data.horaFin || "18:00");
        setDuracionSesionMin(data.duracionSesionMin || 60);
      }
      setCargando(false);
    };
    cargar();
  }, []);

  const toggleDia = (key) => {
    setDiasLaborales((prev) =>
      prev.includes(key) ? prev.filter((d) => d !== key) : [...prev, key]
    );
  };

  const handleGuardar = async () => {
    setGuardando(true);
    setMensaje("");
    try {
      await setDoc(doc(db, "horario_general", "config"), {
        diasLaborales,
        horaInicio,
        horaFin,
        duracionSesionMin: Number(duracionSesionMin)
      });
      setMensaje("Guardado correctamente.");
    } catch (err) {
      setMensaje("Ocurrió un error al guardar.");
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) return <p className="admin-loading-inline">Cargando horario...</p>;

  return (
    <div className="admin-section">
      <h2 className="admin-section-title">Horario general</h2>
      <p className="admin-section-desc">
        Define los días y el rango de horas en que normalmente atiendes. Esto se usa para
        calcular qué horarios ve disponibles cada paciente.
      </p>

      <div className="admin-dias-grid">
        {DIAS.map((d) => (
          <label key={d.key} className={`admin-dia-chip ${diasLaborales.includes(d.key) ? "active" : ""}`}>
            <input
              type="checkbox"
              checked={diasLaborales.includes(d.key)}
              onChange={() => toggleDia(d.key)}
            />
            {d.label}
          </label>
        ))}
      </div>

      <div className="admin-form-row">
        <div>
          <label className="admin-login-label">Hora de inicio</label>
          <input
            type="time"
            className="admin-login-input"
            value={horaInicio}
            onChange={(e) => setHoraInicio(e.target.value)}
          />
        </div>
        <div>
          <label className="admin-login-label">Hora de fin</label>
          <input
            type="time"
            className="admin-login-input"
            value={horaFin}
            onChange={(e) => setHoraFin(e.target.value)}
          />
        </div>
        <div>
          <label className="admin-login-label">Duración por sesión</label>
          <select
            className="admin-login-input"
            value={duracionSesionMin}
            onChange={(e) => setDuracionSesionMin(e.target.value)}
          >
            <option value={30}>30 minutos</option>
            <option value={45}>45 minutos</option>
            <option value={60}>60 minutos</option>
            <option value={90}>90 minutos</option>
          </select>
        </div>
      </div>

      <button className="admin-login-btn admin-btn-inline" onClick={handleGuardar} disabled={guardando}>
        {guardando ? "Guardando..." : "Guardar horario"}
      </button>

      {mensaje && <p className="admin-section-mensaje">{mensaje}</p>}
    </div>
  );
}

export default HorarioGeneral;