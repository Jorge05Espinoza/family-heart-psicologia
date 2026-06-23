function Hero() {
  const handleAgendarCita = () => {
    const contacto = document.getElementById("contacto");
    if (contacto) {
      contacto.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="inicio"
      className="d-flex align-items-center hero-bg"
      style={{
        height: "100vh",
        color: "white",
        position: "relative"
      }}
    >
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.2))"
      }} />

      <div className="container text-center" style={{ position: "relative", zIndex: 2 }}>
        
        <h1 className="hero-title" style={{ 
          fontWeight: "300", 
          fontSize: "3.8rem",
          letterSpacing: "1px",
          color: "#4A4453"
        }}>
          Dra.Ana Lilia Lin
        </h1>

        <h4 className="hero-subtitle" style={{ 
          marginTop: "15px", 
          opacity: 0.95,
          fontWeight: "400",
          color: "#4A4453"
        }}>
          Psicóloga
        </h4>

        <p className="hero-text"
          style={{ 
            maxWidth: "550px", 
            margin: "30px auto",
            lineHeight: "1.8",
            fontSize: "1.1rem",
            color: "#4A4453"
          }}
        >
          Atención psicológica a adolescentes y adultos, especialista en ansiedad, 
          depresión e ideación suicida.
        </p>

        <button 
          className="btn btn-lg rounded-pill hero-btn"
          style={{ 
            backgroundColor: "#E8DCEB", 
            color: "#7E6A8C",
            padding: "12px 30px",
            fontWeight: "500",
            textDecoration: "none"
          }}
          onClick={handleAgendarCita}
        >
          Agendar cita
        </button>

      </div>
    </section>
  );
}
export default Hero; 