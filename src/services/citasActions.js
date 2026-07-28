import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_v4c6hrq";
const EMAILJS_TEMPLATE_ID_CITA = "template_l4jhl8q";
const EMAILJS_PUBLIC_KEY = "idRn1k6mWRC1s53yE";

export async function confirmarCita(cita) {
  await updateDoc(doc(db, "citas", cita.id), { estado: "confirmada" });

  if (cita.correo) {
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID_CITA,
        {
          nombre: cita.nombrePaciente,
          correo: cita.correo,
          fecha: cita.fecha,
          hora: cita.hora,
          modalidad: cita.modalidad,
          asunto: "Tu cita en Family Heart ha sido confirmada ✓",
          mensaje_principal: "Tu cita ha sido confirmada por la psicóloga.",
          mensaje_secundario: "Te esperamos. Si tienes cualquier duda antes de tu sesión, puedes escribirnos por WhatsApp."
        },
        EMAILJS_PUBLIC_KEY
      );
    } catch (err) {
      console.error("Error al notificar confirmación:", err);
    }
  }
}

export async function cancelarCita(cita) {
  await updateDoc(doc(db, "citas", cita.id), { estado: "cancelada" });
  await deleteDoc(doc(db, "disponibilidad_ocupada", cita.id));

  if (cita.correo) {
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID_CITA,
        {
          nombre: cita.nombrePaciente,
          correo: cita.correo,
          fecha: cita.fecha,
          hora: cita.hora,
          modalidad: cita.modalidad,
          asunto: "Tu cita en Family Heart fue cancelada",
          mensaje_principal: "Lamentamos informarte que tu cita fue cancelada.",
          mensaje_secundario: "Si deseas agendar en otro horario, puedes hacerlo directamente desde nuestro sitio o escribirnos por WhatsApp y con gusto te ayudamos a encontrar un espacio disponible."
        },
        EMAILJS_PUBLIC_KEY
      );
    } catch (err) {
      console.error("Error al notificar cancelación:", err);
    }
  }
}