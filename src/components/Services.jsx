import { Brain, Users, Heart, Shield, Sparkles, CheckCircle } from "lucide-react";

function Services() {
  const servicios = [
    {
      icono: Brain,
      titulo: "Psicoterapia para Adultos",
      descripcion: "Espacio confidencial para superar la ansiedad y la depresión. Aprende a gestionar tus emociones y rompe ciclos de pensamientos negativos con herramientas científicas."
    },
    {
      icono: Users,
      titulo: "Terapia Infantil y de Adolescentes",
      descripcion: "Apoyo especializado en problemas de conducta, bajo rendimiento escolar y manejo emocional. Orientamos a los padres para restaurar la armonía familiar."
    },
    {
      icono: Heart,
      titulo: "Terapia de Pareja",
      descripcion: "Resolución de conflictos, mejora de la comunicación y superación de crisis. Reconstruyan la confianza con estrategias prácticas orientadas al mutuo acuerdo."
    },
    {
      icono: Shield,
      titulo: "Intervención en Adicciones",
      descripcion: "Tratamiento integral y libre de juicios para recuperar el control de tu vida. Diseñamos un plan de prevención de recaídas adaptado a tu realidad."
    },
    {
      icono: Sparkles,
      titulo: "Atención a Crisis y Salud Mental",
      descripcion: "Protocolos de intervención inmediata para depresión severa e ideación suicida. Un refugio seguro enfocado en la preservación de la vida y el bienestar."
    },
    {
      icono: CheckCircle,
      titulo: "Modalidad Presencial y Online",
      descripcion: "Consulta en Hermosillo o desde donde estés, con la misma calidez y confidencialidad. Sesiones adaptadas a tu horario y ritmo de vida."
    }
  ];

  return (
    <section id="servicios" className="services-section">
      <div className="container" style={{ maxWidth: "1080px" }}>

        <p className="services-eyebrow">SERVICIOS</p>

        <h2 className="services-title">
          Acompañamiento para <em>cada etapa</em> de tu vida
        </h2>

        <p className="services-subtitle">
          Cada proceso terapéutico se diseña a medida, combinando evidencia clínica y un
          enfoque profundamente humano.
        </p>

        <div className="row gy-4">
          {servicios.map((s, i) => {
            const Icono = s.icono;
            return (
              <div className="col-md-4" key={i}>
                <div className="service-card">
                  <div className="service-icon">
                    <Icono size={20} />
                  </div>
                  <h5>{s.titulo}</h5>
                  <p>{s.descripcion}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );  
}

export default Services;