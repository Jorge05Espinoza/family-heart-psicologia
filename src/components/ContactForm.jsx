import { useState } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_v4c6hrq";
const EMAILJS_TEMPLATE_ID = "template_l4jhl8q";
const EMAILJS_PUBLIC_KEY = "idRn1k6mWRC1s53yE";

function ContactForm() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    paraQuien: "",
    modalidad: "",
    motivo: "",
    mensaje: ""
  });

  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nombre || !form.telefono) {
      alert("Por favor completa al menos tu nombre y teléfono.");
      return;
    }

    setEnviando(true);

    // 1. Enviar correo de confirmación (si dejó su correo)
    if (form.correo) {
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            nombre: form.nombre,
            correo: form.correo
          },
          EMAILJS_PUBLIC_KEY
        );
      } catch (error) {
        console.error("Error al enviar el correo de confirmación:", error);
        // No bloqueamos el flujo si el correo falla — WhatsApp sigue funcionando igual
      }
    }

    // 2. Abrir WhatsApp con los datos (como ya funcionaba)
    const texto =
      `Hola, quisiera solicitar información / agendar una cita.%0A%0A` +
      `*Nombre:* ${form.nombre}%0A` +
      `*Correo:* ${form.correo || "No indicado"}%0A` +
      `*Teléfono:* ${form.telefono}%0A` +
      `*Consulta para:* ${form.paraQuien || "No indicado"}%0A` +
      `*Modalidad:* ${form.modalidad || "No indicado"}%0A` +
      `*Motivo:* ${form.motivo || "No indicado"}%0A` +
      `*Mensaje:* ${form.mensaje || "Sin mensaje adicional"}`;

    window.open(`https://wa.me/526671196700?text=${texto}`, "_blank");

    setEnviando(false);
  };

  return (
    <div className="contact-form-card">
      <form onSubmit={handleSubmit}>

        <div className="form-row">
          <div className="form-group">
            <label>Nombre completo *</label>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Tu nombre"
            />
          </div>

          <div className="form-group">
            <label>Teléfono (WhatsApp) *</label>
            <input
              type="tel"
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              placeholder="10 dígitos"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Correo electrónico</label>
          <input
            type="email"
            name="correo"
            value={form.correo}
            onChange={handleChange}
            placeholder="tucorreo@ejemplo.com"
          />
        </div>

        <div className="form-group">
          <label>¿Para quién es la consulta?</label>
          <div className="radio-group">
            <label className="radio-option">
              <input type="radio" name="paraQuien" value="Para mí (Adulto)" onChange={handleChange} />
              Para mí (Adulto)
            </label>
            <label className="radio-option">
              <input type="radio" name="paraQuien" value="Para mi hijo/a (Niño o Adolescente)" onChange={handleChange} />
              Para mi hijo/a (Niño o Adolescente)
            </label>
            <label className="radio-option">
              <input type="radio" name="paraQuien" value="Para mi pareja y para mí" onChange={handleChange} />
              Para mi pareja y para mí
            </label>
          </div>
        </div>

        <div className="form-group">
          <label>Modalidad de preferencia</label>
          <div className="radio-group">
            <label className="radio-option">
              <input type="radio" name="modalidad" value="Presencial" onChange={handleChange} />
              Presencial
            </label>
            <label className="radio-option">
              <input type="radio" name="modalidad" value="Online (Videollamada)" onChange={handleChange} />
              Online (Videollamada)
            </label>
          </div>
        </div>

        <div className="form-group">
          <label>Motivo principal de la consulta</label>
          <select name="motivo" value={form.motivo} onChange={handleChange}>
            <option value="">Selecciona una opción</option>
            <option value="Ansiedad/Depresión">Ansiedad/Depresión</option>
            <option value="Problemas de Conducta">Problemas de Conducta</option>
            <option value="Adicciones">Adicciones</option>
            <option value="Relación de Pareja">Relación de Pareja</option>
            <option value="Otro">Otro</option>
          </select>
        </div>

        <div className="form-group">
          <label>Mensaje adicional o dudas</label>
          <textarea
            name="mensaje"
            rows="4"
            value={form.mensaje}
            onChange={handleChange}
            placeholder="Cuéntame brevemente qué te gustaría trabajar..."
          />
        </div>

        <button type="submit" className="form-submit-btn" disabled={enviando}>
          {enviando ? "Enviando..." : "Solicitar información / Agendar cita"}
        </button>

        <p className="form-privacy-note">
          Tus datos serán tratados de forma estrictamente confidencial por la Psicóloga
          Ana Lilia Lin Urias, únicamente para gestionar tu solicitud de cita.
        </p>

      </form>
    </div>
  );
}

export default ContactForm;