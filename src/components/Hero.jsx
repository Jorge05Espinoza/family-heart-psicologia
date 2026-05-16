function Hero() {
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

      {/* 🔥 overlay elegante */}
      <div style={{
  position: "absolute",
  inset: 0,
  background: "linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.2))"
}} />

      <div className="container text-center" style={{ position: "relative", zIndex: 2 }}>
        
        <h1 style={{ 
          fontWeight: "300", 
          fontSize: "3.8rem",
          letterSpacing: "1px",
          color: "#4A4453"
        }}>
          Dra.Ana Lilia Lin
        </h1>

        <h4 style={{ 
          marginTop: "15px", 
          opacity: 0.95,
          fontWeight: "400",
          color: "#4A4453"
        }}>
          Psicóloga
        </h4>

        <p 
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

        <a
          className="btn btn-lg rounded-pill"
          href="#agendar"
          style={{
            backgroundColor: "#E8DCEB",
            color: "#7E6A8C",
            padding: "12px 30px",
            fontWeight: "500",
            textDecoration: "none"
          }}
        >
          Agendar cita
        </a>

      </div>
    </section>
  );
}
export default Hero; 