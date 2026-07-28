import { useEffect, useState } from "react";
import { collection, addDoc, doc, setDoc, getDocs, getDoc, query, where } from "firebase/firestore";
import { db } from "../../firebase";
import emailjs from "@emailjs/browser";

const DIA_SEMANA = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
const EMAILJS_SERVICE_ID = "service_v4c6hrq";
const EMAILJS_TEMPLATE_ID_CITA = "template_l4jhl8q";
const EMAILJS_PUBLIC_KEY = "idRn1k6mWRC1s53yE";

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

function NuevaCitaModal({ onClose, onCreada }) {
  const [config, setConfig] = useState(null);
  const [fecha, setFecha] = useState("");
  const [slotsDisponibles, setSlotsDisponibles] = useState([]);
  const [hora, setHora] = useState("");
  const [permitirFueraDeHorario, setPermitirFueraDeHorario] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [nombrePaciente, setNombrePaciente] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [modalidad, setModalidad] = useState("Presencial");
  const [motivoConsulta, setMotivoConsulta] = useState("");
  const [estadoInicial, setEstadoInicial] = useState("confirmada");
  const [notificarCorreo, setNotificarCorreo] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      const snap = await getDoc(doc(db, "horario_general", "config"));
      if (snap.exists()) setConfig(snap.data());
      setCargando(false);
    };
    cargar();
  }, []);

  useEffect(() => {
    const buscarSlots = async () => {
      if (!config || !fecha) {
        setSlotsDisponibles([]);
        return;
      }
      const q = query(collection(db, "disponibilidad_ocupada"), where("fecha", "==", fecha));
      const snap = await getDocs(q);
      const ocupados = snap.docs.map((d) => d.data().hora);
      const todos = generarSlots(config.horaInicio, config.horaFin, config.duracionSesionMin);
      setSlotsDisponibles(todos.filter((s) => !ocupados.includes(s)));
    };
    buscarSlots();
  }, [config, fecha]);

  const handleGuardar = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fecha || !hora) {
      setErrorMsg("Selecciona fecha y hora.");
      return;
    }
    if (!nombrePaciente || !telefono) {
      setErrorMsg("El nombre y teléfono son obligatorios.");
      return;
    }

    setGuardando(true);
    try {
      const citaRef = await addDoc(collection(db, "citas"), {
        fecha,
        hora,
        nombrePaciente,
        telefono,
        correo,
        modalidad,
        motivoConsulta,
        estado: estadoInicial,
        creadaPorAdmin: true,
        createdAt: new Date().toISOString()
      });

      await setDoc(doc(db, "disponibilidad_ocupada", citaRef.id), { fecha, hora });

      if (notificarCorreo && correo) {
        try {
          await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID_CITA,
            {
              nombre: nombrePaciente,
              correo,
              fecha,
              hora,
              modalidad,
              asunto:
                estadoInicial === "confirmada"
                  ? "Tu cita en Family Heart ha sido confirmada ✓"
                  : "Tu cita en Family Heart ha sido registrada",
              mensaje_principal:
                estadoInicial === "confirmada"
                  ? "Tu cita fue agendada y confirmada por la psicóloga."
                  : "Tu cita fue registrada y está pendiente de confirmación.",
              mensaje_secundario: "Si tienes cualquier duda antes de tu sesión, puedes escribirnos por WhatsApp."
            },
            EMAILJS_PUBLIC_KEY
          );
        } catch (emailErr) {
          console.error("Error al notificar cita manual:", emailErr);
        }
      }

      onCreada();
      onClose();
    } catch (err) {
      setErrorMsg("Ocurrió un error al guardar la cita. Intenta de nuevo.");
    } finally {
      setGuardando(false);
    }
  };

  const hoyStr = new Date().toISOString().split("T")[0];
  const diaKey = fecha ? DIA_SEMANA[new Date(fecha + "T00:00:00").getDay()] : null;
  const diaFueraDeHorario = config && diaKey && !config.diasLaborales.includes(diaKey);

  return (
    <div className="reagendar-overlay" onClick={onClose}>
      <div className="reagendar-modal" onClick={(e) => e.stopPropagation()}>
        <h3 className="reagendar-titulo">Nueva cita manual</h3>
        <p className="reagendar-actual">
          Para pacientes que contactaron por WhatsApp, teléfono o el formulario de dudas.
        </p>

        {cargando ? (
          <p className="admin-loading-inline">Cargando...</p>
        ) : (
          <form onSubmit={handleGuardar}>
            <label className="admin-login-label">Nombre completo</label>
            <input
              className="admin-login-input"
              value={nombrePaciente}
              onChange={(e) => setNombrePaciente(e.target.value)}
              required
            />

            <label className="admin-login-label">Teléfono (WhatsApp)</label>
            <input
              className="admin-login-input"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              required
            />

            <label className="admin-login-label">Correo electrónico (opcional)</label>
            <input
              type="email"
              className="admin-login-input"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />

            <label className="admin-login-label">Modalidad</label>
            <select className="admin-login-input" value={modalidad} onChange={(e) => setModalidad(e.target.value)}>
              <option value="Presencial">Presencial</option>
              <option value="Online">Online</option>
            </select>

            <label className="admin-login-label">Motivo de consulta</label>
            <select className="admin-login-input" value={motivoConsulta} onChange={(e) => setMotivoConsulta(e.target.value)}>
              <option value="">Selecciona una opción</option>
              <option value="Ansiedad/Depresión">Ansiedad/Depresión</option>
              <option value="Problemas de Conducta">Problemas de Conducta</option>
              <option value="Adicciones">Adicciones</option>
              <option value="Relación de Pareja">Relación de Pareja</option>
              <option value="Otro">Otro</option>
            </select>

            <label className="admin-login-label">Fecha</label>
            <input
              type="date"
              className="admin-login-input"
              min={hoyStr}
              value={fecha}
              onChange={(e) => {
                setFecha(e.target.value);
                setHora("");
              }}
              required
            />

            {diaFueraDeHorario && !permitirFueraDeHorario && (
              <p className="booking-error">
                Ese día está fuera de tu horario laboral habitual.{" "}
                <button
                  type="button"
                  className="admin-list-delete"
                  style={{ display: "inline" }}
                  onClick={() => setPermitirFueraDeHorario(true)}
                >
                  Agendar de todos modos
                </button>
              </p>
            )}

            {fecha && (!diaFueraDeHorario || permitirFueraDeHorario) && (
              <div className="booking-slots" style={{ marginTop: 10 }}>
                <p className="admin-login-label">Hora</p>
                {slotsDisponibles.length === 0 && !permitirFueraDeHorario ? (
                  <p className="booking-error">No quedan horarios libres ese día.</p>
                ) : (
                  <>
                    <div className="booking-slots-grid">
                      {slotsDisponibles.map((s) => (
                        <button
                          type="button"
                          key={s}
                          className={`booking-slot-btn ${hora === s ? "active" : ""}`}
                          onClick={() => setHora(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    {permitirFueraDeHorario && (
                      <input
                        type="time"
                        className="admin-login-input"
                        style={{ marginTop: 10 }}
                        value={hora}
                        onChange={(e) => setHora(e.target.value)}
                      />
                    )}
                  </>
                )}
              </div>
            )}

            <label className="admin-login-label">Estado inicial</label>
            <select
              className="admin-login-input"
              value={estadoInicial}
              onChange={(e) => setEstadoInicial(e.target.value)}
            >
              <option value="confirmada">Confirmada (ya se acordó con el paciente)</option>
              <option value="pendiente">Pendiente</option>
            </select>

            {correo && (
              <label className="radio-option" style={{ marginTop: 12, display: "flex", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={notificarCorreo}
                  onChange={(e) => setNotificarCorreo(e.target.checked)}
                />
                Notificar al paciente por correo
              </label>
            )}

            {errorMsg && <p className="booking-error">{errorMsg}</p>}

            <div className="reagendar-acciones">
              <button type="button" className="admin-logout-btn" onClick={onClose} disabled={guardando}>
                Cancelar
              </button>
              <button type="submit" className="admin-login-btn admin-btn-inline" disabled={guardando || !hora}>
                {guardando ? "Guardando..." : "Crear cita"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default NuevaCitaModal;