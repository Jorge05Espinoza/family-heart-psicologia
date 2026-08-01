import { Check } from "lucide-react";
import psicologoImg from "../img/psicologo.jpeg";

function About() {
  return (
    <section id="sobre-mi" className="about-section">

      <div className="container" style={{ maxWidth: "1080px" }}>

        <div className="row align-items-center justify-content-between gy-5">

          {/* Imagen */}
          <div className="col-lg-5 pe-lg-4">
            <div className="about-image-wrap">
              <img
                src={psicologoImg}
                alt="Psicóloga Ana Lilia Lin Urias"
                className="about-image"
              />
              <div className="about-badge">
                <span className="about-badge-label">Especialidad</span>
                <span className="about-badge-text">Terapia Cognitivo Conductual (TCC)</span>
              </div>
            </div>
          </div>

          {/* Texto */}
          <div className="col-lg-6 ps-lg-2">
            <div className="about-content">

              <p className="about-eyebrow">SOBRE MÍ</p>

              <h2 className="about-title">
                Psicóloga <em>Ana Lilia Lin Urias</em>
              </h2>

              <p>
                Graduada de la Universidad de Occidente, con maestría en psicología clínica
                por la Universidad del Golfo de California y Especialidad en Promoción de la
                Salud y Prevención del Comportamiento Adictivo por la Universidad Autónoma de
                México, con especialización clínica en Terapia Cognitivo Conductual (TCC).
              </p>

              <p>
                Soy psicóloga con más de 22 años de experiencia acompañando a personas que
                atraviesan ansiedad, depresión, estrés, adicciones y problemas de conducta.
              </p>

              <p>
                Entiendo la psicoterapia como un proceso de colaboración activa.
                Mi objetivo no es solo escuchar, sino trabajar contigo codo a codo
                para desarmar los patrones de pensamiento que te limitan y
                reemplazarlos por estrategias prácticas aplicables en tu día a día.
              </p>

              <ul className="about-checklist">
                <li>
                  <span className="about-check-icon"><Check size={14} /></span>
                  <span>
                    <strong>Evidencia científica:</strong> metodologías respaldadas por estudios clínicos.
                  </span>
                </li>

                <li>
                  <span className="about-check-icon"><Check size={14} /></span>
                  <span>
                    <strong>Respeto y escucha activa:</strong> espacio libre de juicios.
                  </span>
                </li>

                <li>
                  <span className="about-check-icon"><Check size={14} /></span>
                  <span>
                    <strong>Flexibilidad integral:</strong> adaptado a niños, adolescentes, adultos y parejas.
                  </span>
                </li>
              </ul>

              <blockquote className="about-quote">
                "No podemos cambiar el pasado, pero sí podemos cambiar la forma en que lo
                interpretamos y cómo respondemos a nuestro presente."
              </blockquote>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;