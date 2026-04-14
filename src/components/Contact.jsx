function Contact() {
  return (
    <section className="contact-section" id="contacto">
      <div className="container">

        <div className="contact-card">

          <h2>Contacto</h2>
          <p className="subtitle">Agenda tu cita o resuelve tus dudas</p>

          <div className="contact-info">

            <div className="contact-item">
              <span>📞</span>
              <p>667 119 6700</p>
            </div>

            <div className="contact-item">
              <span>✉️</span>
              <p>analilialinurias@gmail.com</p>
            </div>

          </div>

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
    </section>
  );
}

export default Contact;