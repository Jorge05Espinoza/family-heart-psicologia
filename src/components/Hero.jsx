import HeroIllustration from "./HeroIllustration";
function Hero() {
  const handleAgendarCita = () => {
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleVerServicios = () => {
    document.getElementById("servicios")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="hero-section">
      <div className="hero-blob hero-blob-1"></div>
      <div className="hero-blob hero-blob-2"></div>
       <HeroIllustration />
       <div className="hero-particles">
          <span className="hero-particle p1"></span>
          <span className="hero-particle p2"></span>
          <span className="hero-particle p3"></span>
          <span className="hero-particle p4"></span>
          <span className="hero-particle p5"></span>
        </div>
      <div className="container">
        <div className="row align-items-center gy-5">

          <div className="col-lg-7">
            <p className="hero-eyebrow">— PSICOLOGÍA CLÍNICA · CULIACÁN</p>

            <h1 className="hero-title">
              Family Heart: <em>Psicología Integral</em>
            </h1>

            <p className="hero-text">
              Espacio de apoyo emocional y herramientas prácticas para cada etapa de tu vida.
              Transforma tus pensamientos, para transformar tu vida. Nos especializamos en
              Terapia Cognitivo Conductual (TCC), un enfoque científico y orientado a la acción.
              Trabajamos juntos para identificar patrones de pensamiento negativos y cambiarlos
              por herramientas prácticas que te ayudarán a superar la ansiedad, la depresión y el estrés.
            </p>

            <div className="hero-buttons">
              <button className="btn btn-lg rounded-pill hero-btn-primary" onClick={handleAgendarCita}>
                Agendar una cita →
              </button>
              <button className="btn btn-lg rounded-pill hero-btn-outline" onClick={handleVerServicios}>
                Ver servicios
              </button>
            </div>

            <ul className="hero-checklist">
              <li>✓ Terapia Presencial: entorno seguro y privado</li>
              <li>✓ Sesiones Online: misma calidad desde tu hogar</li>
            </ul>
          </div>

          <div className="col-lg-5">
            <div className="hero-quote-panel">
              <span className="hero-quote-mark">“</span>
              <p className="hero-quote-panel-text">
                Cuidando el bienestar de lo que más amas.
              </p>
              <div className="hero-quote-divider"></div>
              <span className="hero-quote-panel-tag">Family Heart · Psicología Integral</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;