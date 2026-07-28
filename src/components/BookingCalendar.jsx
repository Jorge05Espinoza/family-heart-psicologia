import { useEffect, useMemo, useState } from "react";
import { collection, addDoc, doc, setDoc, getDocs, getDoc, query, where } from "firebase/firestore";
import { db } from "../firebase";
import emailjs from "@emailjs/browser";

const DIA_SEMANA = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
const EMAILJS_SERVICE_ID = "service_v4c6hrq";
const EMAILJS_TEMPLATE_ID_CITA = "template_l4jhl8q"; // reemplaza con el que copiaste en el Paso 1
const EMAILJS_PUBLIC_KEY = "idRn1k6mWRC1s53yE";
const CONSENTIMIENTO_URL = "https://family-heart.netlify.app/docs/consentimiento_informado.pdf"; // reemplaza con tu dominio real una vez publicado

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

function BookingCalendar() {
  const [config, setConfig] = useState(null);
  const [bloqueos, setBloqueos] = useState([]);
  const [fechaSeleccionada, setFechaSeleccionada] = useState("");
  const [horariosOcupados, setHorariosOcupados] = useState([]);
  const [horaSeleccionada, setHoraSeleccionada] = useState("");
  const [cargandoOcupados, setCargandoOcupados] = useState(false);
  const [cargandoConfig, setCargandoConfig] = useState(true);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [confirmado, setConfirmado] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [nombrePaciente, setNombrePaciente] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [modalidad, setModalidad] = useState("Presencial");
  const [motivoConsulta, setMotivoConsulta] = useState("");

  useEffect(() => {
    const cargarConfig = async () => {
      const snap = await getDoc(doc(db, "horario_general", "config"));
      if (snap.exists()) setConfig(snap.data());

      const bloqueosSnap = await getDocs(collection(db, "bloqueos"));
      setBloqueos(bloqueosSnap.docs.map((d) => d.data().fecha));
      setCargandoConfig(false);
    };
    cargarConfig();
  }, []);

  const diaValido = (fechaStr) => {
    if (!config) return false;
    const fecha = new Date(fechaStr + "T00:00:00");
    const diaKey = DIA_SEMANA[fecha.getDay()];
    if (!config.diasLaborales.includes(diaKey)) return false;
    if (bloqueos.includes(fechaStr)) return false;
    return true;
  };

  const handleFechaChange = async (e) => {
    const fecha = e.target.value;
    setFechaSeleccionada(fecha);
    setHoraSeleccionada("");
    setMostrarForm(false);
    setErrorMsg("");

    if (!fecha) return;

    if (!diaValido(fecha)) {
      setErrorMsg("No hay atención disponible ese día. Elige otra fecha.");
      setHorariosOcupados([]);
      return;
    }

    setCargandoOcupados(true);
    const q = query(collection(db, "disponibilidad_ocupada"), where("fecha", "==", fecha));
    const snap = await getDocs(q);
    setHorariosOcupados(snap.docs.map((d) => d.data().hora));
    setCargandoOcupados(false);
  };

  const slotsDisponibles = useMemo(() => {
    if (!config || !fechaSeleccionada || !diaValido(fechaSeleccionada)) return [];
    const todos = generarSlots(config.horaInicio, config.horaFin, config.duracionSesionMin);
    return todos.filter((s) => !horariosOcupados.includes(s));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config, fechaSeleccionada, horariosOcupados]);

  const handleSeleccionarHora = (hora) => {
    setHoraSeleccionada(hora);
    setMostrarForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setErrorMsg("");
    try {
      const citaRef = await addDoc(collection(db, "citas"), {
        fecha: fechaSeleccionada,
        hora: horaSeleccionada,
        nombrePaciente,
        telefono,
        correo,
        modalidad,
        motivoConsulta,
        estado: "pendiente",
        createdAt: new Date().toISOString()
      });

      await setDoc(doc(db, "disponibilidad_ocupada", citaRef.id), {
        fecha: fechaSeleccionada,
        hora: horaSeleccionada
      });

      // Enviar correo de confirmación, solo si dejó su correo
      if (correo) {
        try {
          await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID_CITA,
            {
              nombre: nombrePaciente,
              correo: correo,
              fecha: fechaSeleccionada,
              hora: horaSeleccionada,
              modalidad: modalidad,
              asunto: "Tu cita en Family Heart ha sido solicitada",
              mensaje_principal: "Gracias por agendar tu cita en Family Heart: Psicología Integral. Un profesional de nuestro equipo la confirmará en breve.",
              mensaje_secundario: `Antes de tu sesión, por favor descarga y revisa el consentimiento informado: ${CONSENTIMIENTO_URL}`
            },
            EMAILJS_PUBLIC_KEY
          );
        } catch (emailError) {
          console.error("Error al enviar el correo de confirmación:", emailError);
          // No bloqueamos el flujo si el correo falla — la cita ya quedó guardada
        }
      }

      setConfirmado(true);
    } catch (err) {
      setErrorMsg("Ocurrió un error al agendar. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  };

  const hoyStr = new Date().toISOString().split("T")[0];

  if (confirmado) {
    return (
      <div className="booking-confirmado">
        <p className="booking-confirmado-icono">✓</p>
        <h3>¡Cita solicitada!</h3>
        <p>
          Agendaste para el <strong>{fechaSeleccionada}</strong> a las <strong>{horaSeleccionada}</strong>.
          Te confirmaremos por WhatsApp o correo en breve.
        </p>
      </div>
    );
  }

  if (cargandoConfig) {
    return <p className="booking-cargando">Cargando calendario disponible...</p>;
  }

  if (!config) {
    return (
      <p className="booking-error">
        El calendario de citas aún no está disponible. Por favor contáctanos por WhatsApp
        mientras tanto.
      </p>
    );
  }

  return (
    <div className="booking-calendar">
      <label className="admin-login-label">Elige una fecha</label>
      <input
        type="date"
        className="admin-login-input"
        min={hoyStr}
        value={fechaSeleccionada}
        onChange={handleFechaChange}
      />

      {errorMsg && <p className="booking-error">{errorMsg}</p>}

      {fechaSeleccionada && !errorMsg && (
        <div className="booking-slots">
          {cargandoOcupados ? (
            <p className="booking-cargando">Buscando horarios...</p>
          ) : slotsDisponibles.length === 0 ? (
            <p className="booking-error">No quedan horarios disponibles ese día. Elige otra fecha.</p>
          ) : (
            <>
              <p className="admin-login-label">Horarios disponibles</p>
              <div className="booking-slots-grid">
                {slotsDisponibles.map((s) => (
                  <button
                    type="button"
                    key={s}
                    className={`booking-slot-btn ${horaSeleccionada === s ? "active" : ""}`}
                    onClick={() => handleSeleccionarHora(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {mostrarForm && (
        <form className="booking-form" onSubmit={handleSubmit}>
          <p className="booking-form-resumen">
            Cita el <strong>{fechaSeleccionada}</strong> a las <strong>{horaSeleccionada}</strong>
          </p>

          <label className="admin-login-label">Nombre completo</label>
          <input className="admin-login-input" required value={nombrePaciente} onChange={(e) => setNombrePaciente(e.target.value)} />

          <label className="admin-login-label">Teléfono (WhatsApp)</label>
          <input className="admin-login-input" required value={telefono} onChange={(e) => setTelefono(e.target.value)} />

          <label className="admin-login-label">Correo electrónico</label>
          <input type="email" className="admin-login-input" value={correo} onChange={(e) => setCorreo(e.target.value)} />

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

          {errorMsg && <p className="booking-error">{errorMsg}</p>}

          <button type="submit" className="admin-login-btn" disabled={enviando}>
            {enviando ? "Agendando..." : "Confirmar cita"}  
          </button>
        </form>
      )}
    </div>
  );
}

export default BookingCalendar;