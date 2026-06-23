// hooks/useChatbot.js
//
// Hook que centraliza toda la comunicación con el endpoint único del chatbot.
// Maneja el sessionId automáticamente (lo guarda en memoria del componente)
// y expone funciones simples para que el componente de UI no sepa nada
// de la API por dentro.

import { useState, useCallback, useRef } from "react";

const API_URL = "https://pickmeapi.somee.com/api/Chatbot"; // <-- cambia esto por tu URL real
const CLAVE_ESCUELA = 3; // <-- la escuela de esta instancia del chatbot

export function useChatbot() {
  const [mensajes, setMensajes] = useState([]);
  const [opciones, setOpciones] = useState([]);
  const [esperandoTexto, setEsperandoTexto] = useState(null); // null | "texto" | "password"
  const [cargando, setCargando] = useState(false);
  const sessionIdRef = useRef(null);

  const agregarMensaje = (texto, autor) => {
    setMensajes((prev) => [...prev, { id: Date.now() + Math.random(), texto, autor }]);
  };

  const llamarApi = useCallback(async (body) => {
    setCargando(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: sessionIdRef.current,
          claveEscuela: CLAVE_ESCUELA,
          ...body,
        }),
      });
      const data = await res.json();

      sessionIdRef.current = data.sessionId;

      if (data.mensaje) {
        agregarMensaje(data.mensaje, "bot");
      }

      if (data.tipo === "submenu") {
        setOpciones(data.opciones || []);
        setEsperandoTexto(null);
      } else if (data.tipo === "pedir_texto") {
        setOpciones([]);
        setEsperandoTexto("texto");
      } else if (data.tipo === "pedir_password") {
        setOpciones([]);
        setEsperandoTexto("password");
      } else {
        // tipo === "mensaje" -> respuesta final, regresamos al menú principal
        setEsperandoTexto(null);
        setOpciones([{ keyword: "__root__", label: "Consultar otro tema", tipo: "navegacion" }]);
      }
    } catch (err) {
      agregarMensaje("Tuvimos un problema de conexión. Intenta de nuevo en un momento.", "bot");
    } finally {
      setCargando(false);
    }
  }, []);

  // Abre la conversación por primera vez (sin keyword = menú raíz)
  const iniciar = useCallback(() => {
    if (mensajes.length > 0) return; // ya se inició antes
    llamarApi({});
  }, [llamarApi, mensajes.length]);

  // El usuario tocó un botón de opción
  const seleccionarOpcion = useCallback(
    (opcion) => {
      if (opcion.keyword === "__root__") {
        sessionIdRef.current = null;
        setMensajes([]);
        setOpciones([]);
        llamarApi({});
        return;
      }
      agregarMensaje(opcion.label, "usuario");
      setOpciones([]);
      llamarApi({ keyword: opcion.keyword });
    },
    [llamarApi]
  );

  // El usuario escribió texto libre (celular o contraseña)
  const enviarTexto = useCallback(
    (texto) => {
      const esPassword = esperandoTexto === "password";
      agregarMensaje(esPassword ? "••••••••" : texto, "usuario");
      llamarApi({ textoLibre: texto });
    },
    [llamarApi, esperandoTexto]
  );

  return {
    mensajes,
    opciones,
    esperandoTexto,
    cargando,
    iniciar,
    seleccionarOpcion,
    enviarTexto,
  };
}