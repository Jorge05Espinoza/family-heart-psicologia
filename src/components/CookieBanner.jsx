import { useState, useEffect } from "react";

function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const aceptado = localStorage.getItem("cookiesAceptadas");
    if (!aceptado) {
      setVisible(true);
    }
  }, []);

  const aceptar = () => {
    localStorage.setItem("cookiesAceptadas", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <p>
        Este sitio utiliza cookies necesarias para su funcionamiento y para mejorar tu
        experiencia. Al continuar navegando, aceptas nuestro uso de cookies conforme a
        nuestro{" "}
        <button className="cookie-link" onClick={aceptar}>
          Aviso de Privacidad
        </button>.
      </p>
      <button className="cookie-accept-btn" onClick={aceptar}>
        Aceptar
      </button>
    </div>
  );
}

export default CookieBanner;