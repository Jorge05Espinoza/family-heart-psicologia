import { useState } from "react";
import { Phone, Mail, MapPin, Lock  } from "lucide-react";
import ContactForm from "./ContactForm";
import LegalModal from "./LegalModal";
import { Link } from "react-router-dom";
import BookingCalendar from "./BookingCalendar";
import navbarIcon from "../img/navbar-icon.png";

function Contact() {
  const year = new Date().getFullYear();
  const [modalAbierto, setModalAbierto] = useState(null);
  const [modo, setModo] = useState("agendar"); // "agendar" | "dudas"

  const datos = [
    { icono: Phone, label: "Teléfono", valor: "662 000 0000" },
    { icono: Mail, label: "Correo", valor: "contacto@familyheart.demo" },
    { icono: MapPin, label: "Dirección", valor: "Culiacan, Sinaloa" }
  ];

  return (
    <footer className="contact-footer" id="contacto">
      <div className="container" style={{ maxWidth: "700px" }}>

        <div className="contact-header">
          <p className="contact-eyebrow">CONTACTO</p>
          <h2 className="contact-title">
            Agenda tu cita o <em>resuelve tus dudas</em>
          </h2>
          <p className="contact-subtitle">
            Respondo personalmente cada consulta. Elige la opción que mejor te funcione.
          </p>
        </div>

        <div className="contact-toggle">
          <button
            className={`contact-toggle-btn ${modo === "agendar" ? "active" : ""}`}
            onClick={() => setModo("agendar")}
          >
            Ya sé que quiero una cita
          </button>
          <button
            className={`contact-toggle-btn ${modo === "dudas" ? "active" : ""}`}
            onClick={() => setModo("dudas")}
          >
            Tengo dudas antes
          </button>
        </div>

        {modo === "agendar" && (
          <div className="contact-cta">
            <BookingCalendar />
            <p className="calendly-note">
              Al agendar, indícanos si prefieres tu sesión presencial u online. Para citas
              presenciales, te compartiremos la dirección por WhatsApp.
            </p>
          </div>
        )}

        {modo === "dudas" && (
          <div className="contact-dudas">
            <p className="contact-dudas-intro">
              Cuéntanos tu situación y te respondemos por WhatsApp antes de agendar.
            </p>
            <ContactForm />
          </div>
        )}

        <div className="consent-download">
          <p className="consent-text">
            ¿Ya tienes tu primera cita agendada? Descarga y revisa el consentimiento informado
            antes de tu sesión.
          </p>
            <a
            href="/docs/consentimiento_informado.pdf"
            download
            className="consent-download-btn"
          >
            Descargar Consentimiento Informado
          </a>
        </div>

        <div className="contact-cards">
          {datos.map((d, i) => {
            const Icono = d.icono;
            return (
              <div className="contact-card-item" key={i}>
                <span className="contact-icon">
                  <Icono size={20} color="var(--primary-dark)" />
                </span>
                <div>
                  <p className="contact-label">{d.label}</p>
                  <p className="contact-value">{d.valor}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="social-links">
          <button type="button" aria-label="Instagram (próximamente)">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </button>
          <button type="button" aria-label="Facebook (próximamente)">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
          </button>
        </div>

        <div className="contact-divider" />

        <div className="contact-brand">
          <img src={navbarIcon} alt="Family Heart" className="footer-logo-img" />
          <span className="contact-brand-name">Family Heart</span>
        </div>

        <p className="contact-copy">
          © {year} Family Heart: Psicología Integral · Proyecto demo de portafolio
        </p>
        
        <p className="legal-links">
          <button onClick={() => setModalAbierto("privacidad")}>Aviso de Privacidad</button>
          <span>·</span>
          <button onClick={() => setModalAbierto("terminos")}>Términos y Condiciones</button>
        </p>

        <Link to="/admin" className="admin-access-link" title="Acceso privado">
          <Lock size={12} />
          Acceso privado
        </Link>
      </div>

      {modalAbierto && (
        <LegalModal tipo={modalAbierto} onClose={() => setModalAbierto(null)} />
      )}
    </footer>
  );
}

export default Contact;