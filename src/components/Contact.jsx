import { useState } from "react";
import {   Mail, MapPin, Lock  } from "lucide-react";
import ContactForm from "./ContactForm";
import LegalModal from "./LegalModal";
import { Link } from "react-router-dom";
import BookingCalendar from "./BookingCalendar";
import navbarIcon from "../img/navbar-icon.png";

function WhatsAppIcon({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4a7.94 7.94 0 0 0-6.9 11.9L4 20l4.2-1.1a7.9 7.9 0 0 0 3.85 1h.01a7.94 7.94 0 0 0 5.54-13.58ZM12.06 18.4h-.01a6.6 6.6 0 0 1-3.36-.92l-.24-.14-2.5.65.67-2.43-.16-.25a6.6 6.6 0 0 1 10.24-8.2 6.55 6.55 0 0 1 1.94 4.67 6.6 6.6 0 0 1-6.58 6.62Zm3.6-4.93c-.2-.1-1.17-.58-1.35-.64-.18-.07-.31-.1-.44.1-.13.19-.5.64-.62.78-.11.13-.23.15-.42.05-.2-.1-.83-.3-1.58-.97-.58-.52-.98-1.16-1.09-1.36-.11-.19-.01-.3.09-.4.09-.09.2-.23.3-.35.1-.11.13-.19.2-.32.06-.13.03-.24-.02-.34-.05-.1-.44-1.05-.6-1.44-.16-.38-.32-.33-.44-.33h-.37c-.13 0-.34.05-.52.24-.18.19-.68.66-.68 1.62s.7 1.88.79 2.01c.1.13 1.37 2.09 3.32 2.93.46.2.83.32 1.11.41.47.15.9.13 1.24.08.38-.06 1.17-.48 1.33-.94.17-.46.17-.85.12-.94-.05-.09-.18-.14-.38-.24Z"/>
    </svg>
  );
}

function Contact() {
  const year = new Date().getFullYear();
  const [modalAbierto, setModalAbierto] = useState(null);
  const [modo, setModo] = useState("agendar"); // "agendar" | "dudas"

  const datos = [
    { icono: WhatsAppIcon, label: "WhatsApp", valor: "662 000 0000" },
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