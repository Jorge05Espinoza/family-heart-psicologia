// components/ChatbotBubble.jsx
//
// Burbuja flotante estilo WhatsApp. Se monta una sola vez en App.jsx
// o en Home.jsx y queda visible en todas las páginas donde se incluya.

import { useState, useRef, useEffect } from "react";
import { useChatbot } from "../hooks/useChatbot";
import "./ChatbotBubble.css";

function ChatbotBubble() {
  const [abierto, setAbierto] = useState(false);
  const [textoInput, setTextoInput] = useState("");
  const scrollRef = useRef(null);

  const {
    mensajes,
    opciones,
    esperandoTexto,
    cargando,
    iniciar,
    seleccionarOpcion,
    enviarTexto,
  } = useChatbot();

  useEffect(() => {
    if (abierto) iniciar();
  }, [abierto, iniciar]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [mensajes, opciones, cargando]);

  const handleSubmitTexto = (e) => {
    e.preventDefault();
    if (!textoInput.trim()) return;
    enviarTexto(textoInput.trim());
    setTextoInput("");
  };

  return (
    <div className="chatbot-wrapper">
      {abierto && (
        <div className="chatbot-panel">
          <div className="chatbot-header">
            <div className="chatbot-avatar">🧠</div>
            <div className="chatbot-header-info">
              <span className="chatbot-name">Asistente Psic. Anilia</span>
              <span className="chatbot-status">En línea</span>
            </div>
            <button
              className="chatbot-close"
              onClick={() => setAbierto(false)}
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="chatbot-messages" ref={scrollRef}>
            {mensajes.map((m) => (
              <div
                key={m.id}
                className={m.autor === "bot" ? "msg-bot" : "msg-usuario"}
              >
                {m.texto}
              </div>
            ))}

            {cargando && (
              <div className="msg-bot typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}

            {!cargando && opciones.length > 0 && (
              <div className="chatbot-opciones">
                {opciones.map((op) => (
                  <button
                    key={op.keyword}
                    className="chatbot-opcion-btn"
                    onClick={() => seleccionarOpcion(op)}
                  >
                    {op.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {esperandoTexto && (
            <form className="chatbot-input-area" onSubmit={handleSubmitTexto}>
              <input
                type={esperandoTexto === "password" ? "password" : "text"}
                value={textoInput}
                onChange={(e) => setTextoInput(e.target.value)}
                placeholder={
                  esperandoTexto === "password"
                    ? "Tu contraseña"
                    : "Tu número de celular"
                }
                className="chatbot-input"
                autoFocus
              />
              <button type="submit" className="chatbot-send" aria-label="Enviar">
                ➤
              </button>
            </form>
          )}
        </div>
      )}

      <button
        className="chatbot-bubble-btn"
        onClick={() => setAbierto((v) => !v)}
        aria-label={abierto ? "Cerrar chat" : "Abrir chat de ayuda"}
      >
        {abierto ? "✕" : "💬"}
      </button>
    </div>
  );
}

export default ChatbotBubble;