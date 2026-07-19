import { X } from "lucide-react";

function LegalModal({ tipo, onClose }) {
  const contenido = {
    privacidad: {
      titulo: "Aviso de Privacidad",
      texto: `Los datos personales recopilados en este formulario serán tratados de forma estrictamente confidencial por la Psicóloga Ana Lilia Lin Urias con la única finalidad de gestionar su solicitud de cita, enviar recordatorios y prestar los servicios psicológicos solicitados.

No compartiremos sus datos con terceros sin su consentimiento explícito, salvo por obligación legal o riesgo inminente para la salud.

Para ejercer sus derechos de acceso, rectificación, cancelación u oposición, puede escribirnos a analilialinurias@gmail.com.`
    },
    terminos: {
      titulo: "Términos y Condiciones",
      texto: `Al agendar una cita a través de este sitio, usted acepta recibir comunicación por WhatsApp, teléfono o correo electrónico para coordinar su proceso terapéutico.

Las citas deben cancelarse o reprogramarse con un mínimo de 24 a 48 horas de anticipación; de lo contrario, se cobrará el costo total de la sesión.

Toda la información compartida durante las sesiones es estrictamente confidencial. La confidencialidad solo se romperá por mandato judicial o ante situaciones de riesgo inminente para la vida del paciente o de terceros.

Para más detalles sobre el manejo de tus datos, consulta nuestro Aviso de Privacidad.`
    }
  };

  const data = contenido[tipo];
  if (!data) return null;

  return (
    <div className="legal-modal-overlay" onClick={onClose}>
      <div className="legal-modal" onClick={(e) => e.stopPropagation()}>
        <button className="legal-modal-close" onClick={onClose}>
          <X size={22} />
        </button>
        <h3>{data.titulo}</h3>
        <p style={{ whiteSpace: "pre-line" }}>{data.texto}</p>
      </div>
    </div>
  );
}

export default LegalModal;