import { Target, TrendingUp, FlaskConical } from "lucide-react";

function Enfoque() {
  const razones = [
    {
      icono: Target,
      titulo: "Orientado a soluciones",
      descripcion: "Nos enfocamos en tu presente y en cómo resolver los desafíos actuales."
    },
    {
      icono: TrendingUp,
      titulo: "Resultados medibles",
      descripcion: "Desarrollarás estrategias prácticas para lograr resultados a corto y mediano plazo."
    },
    {
      icono: FlaskConical,
      titulo: "Enfoque científico",
      descripcion: "Es una de las psicoterapias con mayor respaldo y evidencia clínica, aplicable a niños, adolescentes, adultos y parejas."
    }
  ];

  return (
    <section id="enfoque" className="enfoque-section">
      <div className="container" style={{ maxWidth: "1080px" }}>

        <div className="enfoque-header">
          <p className="enfoque-eyebrow">CÓMO TRABAJAMOS</p>

          <h2 className="enfoque-title">
            ¿Por qué elegir <em>este enfoque</em>?
          </h2>

          <div className="enfoque-divider"></div>

          <p className="enfoque-subtitle">
            Terapia Cognitivo Conductual (TCC): un método estructurado, orientado a la acción
            y respaldado por evidencia clínica.
          </p>
        </div>

        <div className="row gy-4">
          {razones.map((r, i) => {
            const Icono = r.icono;
            return (
              <div className="col-md-4" key={i}>
                <div className="enfoque-card">
                  <div className="enfoque-icon">
                    <Icono size={20} />
                  </div>
                  <h5>{r.titulo}</h5>
                  <p>{r.descripcion}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Enfoque;