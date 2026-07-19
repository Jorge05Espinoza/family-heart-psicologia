function Testimonios() {
  const testimonios = [
    {
      nombre: "María G.",
      texto: "Gracias a su ayuda logré superar la ansiedad que me acompañaba desde hace años. Cada sesión fue un paso hacia mi bienestar.",
      estrellas: 5,
    },
    {
      nombre: "Carlos R.",
      texto: "Un espacio seguro y profesional donde pude trabajar mi depresión. Recomiendo ampliamente su enfoque empático y humano.",
      estrellas: 5,
    },
    {
      nombre: "Ana M.",
      texto: "La terapia me dio herramientas para manejar el estrés y mejorar mi relación conmigo misma. Transformó mi vida.",
      estrellas: 4,
    },
  ];

  return (
    <section id="testimonios" className="testimonios-section">
      <div className="container">

        <p className="testimonios-eyebrow">TESTIMONIOS</p>

        <h2 className="testimonios-title">
          Lo que dicen <em>mis pacientes</em>
        </h2>

        <div className="row justify-content-center g-4">
          {testimonios.map((t, i) => (
            <div className="col-md-4" key={i}>
              <div className="testimonio-card">
                <div className="estrellas">
                  {Array.from({ length: 5 }, (_, j) => (
                    <span key={j} className={j < t.estrellas ? "estrella-llena" : "estrella-vacia"}>
                      ★
                    </span>
                  ))}
                </div>
                <p className="testimonio-texto">"{t.texto}"</p>
                <p className="testimonio-nombre">— {t.nombre}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonios;