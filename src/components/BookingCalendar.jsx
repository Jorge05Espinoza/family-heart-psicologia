import { useEffect, useMemo, useState } from "react";
import { collection, addDoc, doc, setDoc, getDocs, getDoc, query, where } from "firebase/firestore";
import { db } from "../firebase";
import emailjs from "@emailjs/browser";
import { diaKeyDeFecha, generarSlotsDia } from "../utils/horarios";

const EMAILJS_SERVICE_ID = "service_v4c6hrq";
const EMAILJS_TEMPLATE_ID_CITA = "template_l4jhl8q";
const EMAILJS_PUBLIC_KEY = "idRn1k6mWRC1s53yE";
const CONSENTIMIENTO_URL = "https://family-heart.netlify.app/docs/consentimiento_informado.pdf";

function BookingCalendar() {
  const [config, setConfig] = useState(null);
  const [bloqueos, setBloqueos] = useState([]);
  const [fechaSeleccionada, setFechaSeleccionada] = useState("");
  const [diaConfigActual, setDiaConfigActual] = useState(null);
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

  const handleFechaChange = async (e) => {
    const fecha = e.target.value;
    setFechaSeleccionada(fecha);
    setHoraSeleccionada("");
    setMostrarForm(false);
    setErrorMsg("");
    setDiaConfigActual(null);

    if (!fecha || !config) return;

    const diaKey = diaKeyDeFecha(fecha);
    const diaConfig = config.dias ? config.dias[diaKey] : null;

    if (!diaConfig || !diaConfig.activo) {
      setErrorMsg("No hay atención disponible ese día. Elige otra fecha.");
      setHorariosOcupados([]);
      return;
    }

    if (bloqueos.includes(fecha)) {
      setErrorMsg("Ese día no está disponible. Elige otra fecha.");
      setHorariosOcupados([]);
      return;
    }

    setDiaConfigActual(diaConfig);

    // Si el día solo permite una modalidad, la seleccionamos automáticamente
    if (diaConfig.modalidades.length === 1) {
      setModalidad(diaConfig.modalidades[0]);
    } else if (!diaConfig.modalidades.includes(modalidad)) {
      setModalidad(diaConfig.modalidades[0]);
    }

    setCargandoOcupados(true);
    const q = query(collection(db, "disponibilidad_ocupada"), where("fecha", "==", fecha));
    const snap = await getDocs(q);
    setHorariosOcupados(snap.docs.map((d) => d.data().hora));
    setCargandoOcupados(false);
  };

  const slotsDisponibles = useMemo(() => {
    if (!config || !diaConfigActual) return [];
    const todos = generarSlotsDia(diaConfigActual, config.duracionSesionMin);
    return todos.filter((s) => !horariosOcupados.includes(s));
  }, [config, diaConfigActual, horariosOcupados]);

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

  if (!config || !config.dias) {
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
              {diaConfigActual && diaConfigActual.modalidades.length === 1 && (
                <p className="booking-modalidad-nota">
                  Este día solo se atiende en modalidad <strong>{diaConfigActual.modalidades[0]}</strong>.
                </p>
              )}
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

          {diaConfigActual && diaConfigActual.modalidades.length > 1 ? (
            <>
              <label className="admin-login-label">Modalidad</label>
              <select className="admin-login-input" value={modalidad} onChange={(e) => setModalidad(e.target.value)}>
                {diaConfigActual.modalidades.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </>
          ) : (
            <input type="hidden" value={modalidad} readOnly />
          )}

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