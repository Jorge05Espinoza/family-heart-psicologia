import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { MessageCircle, Mail } from "lucide-react";
import { db } from "../../firebase";
import ReagendarModal from "./ReagendarModal";
import { confirmarCita, cancelarCita } from "../../services/citasActions";

const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];
const DIAS_SEMANA = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

const ESTADO_LABEL = {
  pendiente: "Pendiente",
  confirmada: "Confirmada",
  cancelada: "Cancelada"
};

function fechaAISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function telefonoLimpio(telefono) {
  return telefono.replace(/\D/g, "");
}

function linkWhatsapp(cita) {
  const texto =
    `Hola ${cita.nombrePaciente}, te escribo de Family Heart sobre tu cita del ` +
    `${cita.fecha} a las ${cita.hora}.`;
  return `https://wa.me/52${telefonoLimpio(cita.telefono)}?text=${encodeURIComponent(texto)}`;
}

function linkCorreo(cita) {
  const asunto = `Sobre tu cita en Family Heart – ${cita.fecha}`;
  const cuerpo = `Hola ${cita.nombrePaciente},\n\nTe escribo sobre tu cita del ${cita.fecha} a las ${cita.hora}.\n\n`;
  return `mailto:${cita.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
}

function AdminCalendarView() {
  const [citas, setCitas] = useState([]);
  const [mesActual, setMesActual] = useState(() => {
    const hoy = new Date();
    return new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  });
  const [diaSeleccionado, setDiaSeleccionado] = useState(null);
  const [citaReagendando, setCitaReagendando] = useState(null);

  useEffect(() => {
    const q = query(collection(db, "citas"), orderBy("fecha"));
    const unsubscribe = onSnapshot(q, (snap) => {
      setCitas(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsubscribe();
  }, []);

  const irMesAnterior = () => {
    setMesActual((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    setDiaSeleccionado(null);
  };

  const irMesSiguiente = () => {
    setMesActual((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    setDiaSeleccionado(null);
  };

  const primerDiaMes = new Date(mesActual.getFullYear(), mesActual.getMonth(), 1);
  const diasEnMes = new Date(mesActual.getFullYear(), mesActual.getMonth() + 1, 0).getDate();
  const offsetInicio = primerDiaMes.getDay();

  const celdas = [];
  for (let i = 0; i < offsetInicio; i++) {
    celdas.push(null);
  }
  for (let dia = 1; dia <= diasEnMes; dia++) {
    celdas.push(new Date(mesActual.getFullYear(), mesActual.getMonth(), dia));
  }

  const citasPorFecha = (fechaISO) => citas.filter((c) => c.fecha === fechaISO);

  const hoyISO = fechaAISO(new Date());
  const citasDelDiaSeleccionado = diaSeleccionado ? citasPorFecha(diaSeleccionado) : [];

  return (
    <div className="admin-section">
      <h2 className="admin-section-title">Calendario de citas</h2>

      <div className="admin-calendar-header">
        <button className="admin-calendar-nav-btn" onClick={irMesAnterior}>‹</button>
        <span className="admin-calendar-mes-label">
          {MESES[mesActual.getMonth()]} {mesActual.getFullYear()}
        </span>
        <button className="admin-calendar-nav-btn" onClick={irMesSiguiente}>›</button>
      </div>

      <div className="admin-calendar-grid">
        {DIAS_SEMANA.map((d) => (
          <div key={d} className="admin-calendar-dow">{d}</div>
        ))}

        {celdas.map((fecha, i) => {
          if (!fecha) return <div key={`vacio-${i}`} className="admin-calendar-daycell admin-calendar-daycell--vacia" />;

          const fechaISO = fechaAISO(fecha);
          const citasDia = citasPorFecha(fechaISO);
          const pendientes = citasDia.filter((c) => c.estado === "pendiente").length;
          const confirmadas = citasDia.filter((c) => c.estado === "confirmada").length;
          const esHoy = fechaISO === hoyISO;
          const esSeleccionado = fechaISO === diaSeleccionado;

          return (
            <button
              key={fechaISO}
              className={`admin-calendar-daycell ${esHoy ? "admin-calendar-daycell--hoy" : ""} ${esSeleccionado ? "admin-calendar-daycell--activa" : ""}`}
              onClick={() => setDiaSeleccionado(fechaISO)}
            >
              <span className="admin-calendar-daynum">{fecha.getDate()}</span>
              {citasDia.length > 0 && (
                <span className="admin-calendar-dots">
                  {pendientes > 0 && <span className="admin-calendar-dot admin-calendar-dot--pendiente" />}
                  {confirmadas > 0 && <span className="admin-calendar-dot admin-calendar-dot--confirmada" />}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {diaSeleccionado && (
        <div className="admin-calendar-detalle">
          <h3 className="admin-calendar-detalle-titulo">
            Citas del {diaSeleccionado}
          </h3>

          {citasDelDiaSeleccionado.length === 0 ? (
            <p className="admin-section-desc">No hay citas este día.</p>
          ) : (
            <ul className="admin-list">
              {citasDelDiaSeleccionado.map((c) => (
                <li key={c.id} className="admin-cita-item">
                  <div className="admin-cita-info">
                    <div className="admin-cita-top">
                      <span className="admin-cita-fecha">{c.hora}</span>
                      <span className={`admin-badge admin-badge-${c.estado}`}>
                        {ESTADO_LABEL[c.estado] || c.estado}
                      </span>
                    </div>
                    <p className="admin-cita-nombre">{c.nombrePaciente}</p>
                    <p className="admin-cita-detalle">
                      {c.modalidad} · {c.motivoConsulta}
                    </p>
                    <p className="admin-cita-contacto">
                      {c.telefono} {c.correo ? `· ${c.correo}` : ""}
                    </p>

                    <div className="admin-cita-contacto-btns">
                       <a
                        href={linkWhatsapp(c)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="admin-btn-contacto admin-btn-contacto--whatsapp"
                      >
                        <MessageCircle size={14} /> WhatsApp
                      </a>
                      {c.correo && (
                        <a href={linkCorreo(c)} className="admin-btn-contacto admin-btn-contacto--correo">
                          <Mail size={14} /> Correo
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="admin-cita-acciones">
                    {c.estado === "pendiente" && (
                      <button className="admin-btn-confirmar" onClick={() => confirmarCita(c)}>
                        Confirmar
                      </button>
                    )}
                    {c.estado !== "cancelada" && (
                      <button className="admin-btn-reagendar" onClick={() => setCitaReagendando(c)}>
                        Reagendar
                      </button>
                    )}
                    {c.estado !== "cancelada" && (
                      <button
                        className="admin-btn-cancelar"
                        onClick={() => {
                            if (window.confirm(`¿Seguro que quieres cancelar la cita de ${c.nombrePaciente} del ${c.fecha} a las ${c.hora}?`)) {
                            cancelarCita(c);
                            }
                        }}
                        >
                        Cancelar
                        </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {citaReagendando && (
        <ReagendarModal
          cita={citaReagendando}
          onClose={() => setCitaReagendando(null)}
          onReagendada={() => {}}
        />
      )}
    </div>
  );
}

export default AdminCalendarView;