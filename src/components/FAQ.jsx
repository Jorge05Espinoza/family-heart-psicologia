import { useState } from "react";
import { ChevronDown } from "lucide-react";

function FAQ() {
  const [abierta, setAbierta] = useState(0);

  const preguntas = [
    {
      pregunta: "¿Qué es la Terapia Cognitivo Conductual (TCC)?",
      respuesta: "Es un enfoque psicoterapéutico respaldado por la ciencia. Se centra en el presente para identificar y modificar los pensamientos y conductas que te causan malestar, brindándote herramientas prácticas para el día a día."
    },
    {
      pregunta: "¿Cómo sé si debo elegir terapia presencial u online?",
      respuesta: "Ambas modalidades tienen la misma efectividad clínica. La opción presencial ofrece un espacio físico neutro y seguro, mientras que la opción online te brinda flexibilidad de horarios y comodidad sin necesidad de trasladarte."
    },
    {
      pregunta: "¿Las sesiones son confidenciales?",
      respuesta: "Absolutamente. Todo lo que hablemos en el espacio terapéutico está protegido por el secreto profesional y las leyes vigentes de protección de datos. Mi prioridad es ofrecerte un entorno 100% seguro, privado y libre de juicios donde puedas expresarte con total libertad."
    },
    {
      pregunta: "¿Cómo abordan los casos de ideación suicida o crisis graves?",
      respuesta: "Abordamos estas situaciones con absoluta prioridad, confidencialidad y protocolos de seguridad basados en la evidencia. Creamos un plan de contención inmediato junto al paciente y, de ser necesario, su red de apoyo."
    },
    {
      pregunta: "¿Cómo es el proceso en la terapia para niños y adolescentes?",
      respuesta: "Iniciamos con una entrevista a los padres o tutores para entender la situación. Las sesiones combinan técnicas dinámicas para los menores y pautas de orientación para la familia, asegurando un trabajo en equipo."
    },
    {
      pregunta: "¿Cuánto dura el tratamiento para adicciones o trastornos de conducta?",
      respuesta: "La duración es personalizada y depende de la complejidad de cada caso. Al evaluar la situación en las primeras sesiones, diseñaremos un plan de tratamiento con objetivos claros y medibles."
    }
  ];

  const toggle = (i) => {
    setAbierta(abierta === i ? -1 : i);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container" style={{ maxWidth: "800px" }}>

        <div className="faq-header">
          <p className="faq-eyebrow">PREGUNTAS FRECUENTES</p>
          <h2 className="faq-title">
            Dudas <em>antes de empezar</em>
          </h2>
          <div className="faq-divider"></div>
          <p className="faq-subtitle">
            Resolvemos las preguntas más comunes para que te sientas segura o seguro
            antes de dar el primer paso.
          </p>
        </div>

        <div className="faq-list">
          {preguntas.map((p, i) => (
            <div className={`faq-item ${abierta === i ? "faq-item--open" : ""}`} key={i}>
              <button className="faq-question" onClick={() => toggle(i)}>
                <span>{p.pregunta}</span>
                <ChevronDown size={20} className="faq-chevron" />
              </button>
              {abierta === i && (
                <p className="faq-answer">{p.respuesta}</p>
              )}
            </div>
          ))}
        </div>  

      </div>
    </section>
  );
}

export default FAQ;