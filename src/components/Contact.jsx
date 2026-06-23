import './styles/Contact.css';

function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer className="contact-footer" id="contacto">
      <div className="contact-top">
        <h2>Contacto</h2>
        <p className="contact-subtitle">Agenda tu cita o resuelve tus dudas</p>
      </div>

      <div className="contact-divider" />
 
          <h2>Contacto</h2>
          <p className="subtitle">Agenda tu cita o resuelve tus dudas</p>

          <div className="contact-info">

            <div className="contact-item">
              <p>📞 667 119 6700</p>
            </div>

            <div className="contact-item">
              <p>✉️  analilialinurias@gmail.com</p>
            </div>

        <div className="contact-item">
          <span className="contact-icon">📞</span>
          <div>
            <p className="contact-label">Teléfono</p>
            <p className="contact-value">667 119 6700</p>
          </div>
        </div>

        <div className="contact-item">
          <span className="contact-icon">✉️</span>
          <div>
            <p className="contact-label">Correo</p>
            <p className="contact-value">Analilialinurias@gmail.com</p>
          </div>
        </div>

        <div className="contact-item">
          <span className="contact-icon">📍</span>
          <div>
            <p className="contact-label">Dirección</p>
            <p className="contact-value">Av. Huatabampo 123, Hermosillo, Sonora, C.P. 83000</p>
          </div>
        </div>

        <div className="contact-item contact-item--cta">
          <a
            href="https://wa.me/526671196700"
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp"
          >
            Agendar por WhatsApp
          </a>
        </div>

      </div>

      <div className="contact-divider" />

      <p className="contact-copy">
        © {year} Ana Lilia Lin · Psicóloga
      </p>

    </footer>
  );
}

export default Contact;