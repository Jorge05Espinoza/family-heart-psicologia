import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { MessageCircle, Mail } from "lucide-react";
import { db } from "../../firebase";
import ReagendarModal from "./ReagendarModal";
import { confirmarCita, cancelarCita } from "../../services/citasActions";

const ESTADO_LABEL = {
  pendiente: "Pendiente",
  confirmada: "Confirmada",
  cancelada: "Cancelada"
};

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

function CitasList() {
  const [citas, setCitas] = useState([]);
  const [filtro, setFiltro] = useState("todas");
  const [citaReagendando, setCitaReagendando] = useState(null);

  useEffect(() => {
    const q = query(collection(db, "citas"), orderBy("fecha"));
    const unsubscribe = onSnapshot(q, (snap) => {
      setCitas(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsubscribe();
  }, []);

  const citasFiltradas = citas.filter((c) =>
    filtro === "todas" ? true : c.estado === filtro
  );

  return (
    <div className="admin-section">
      <h2 className="admin-section-title">Citas</h2>

      <div className="admin-filtro-tabs">
        {["todas", "pendiente", "confirmada", "cancelada"].map((f) => (
          <button
            key={f}
            className={`admin-filtro-btn ${filtro === f ? "active" : ""}`}
            onClick={() => setFiltro(f)}
          >
            {f === "todas" ? "Todas" : ESTADO_LABEL[f]}
          </button>
        ))}
      </div>

      {citasFiltradas.length === 0 && (
        <p className="admin-section-desc">No hay citas en esta categoría.</p>
      )}

      <ul className="admin-list">
        {citasFiltradas.map((c) => (
          <li key={c.id} className="admin-cita-item">
            <div className="admin-cita-info">
              <div className="admin-cita-top">
                <span className="admin-cita-fecha">{c.fecha} · {c.hora}</span>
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
                <>
                  <button className="admin-btn-reagendar" onClick={() => setCitaReagendando(c)}>
                    Reagendar
                  </button>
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
                </>
              )}
            </div>
          </li>
        ))}
      </ul>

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

export default CitasList;