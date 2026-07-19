import { useState } from "react";
import navbarIcon from "../img/navbar-icon.png";
import AgendarButton from "./AgendarButton";

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const toggleMenu = () => setMenuAbierto(!menuAbierto);
  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <nav className="navbar navbar-expand-lg fixed-top shadow-sm" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <a
          className="navbar-brand fw-light d-flex align-items-center gap-2"
          href="#inicio"
          onClick={cerrarMenu}
          style={{ color: "var(--primary)", fontSize: "1.4rem", fontFamily: "'Playfair Display', serif" }}
        >
          <img src={navbarIcon} alt="Family Heart" style={{ width: "34px", height: "34px" }} />
          Family Heart
        </a>

        <button
          className="navbar-toggler"
          onClick={toggleMenu}
          aria-expanded={menuAbierto}
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${menuAbierto ? "show" : ""}`} id="menu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="#inicio" onClick={cerrarMenu}>Inicio</a></li>
            <li className="nav-item"><a className="nav-link" href="#sobre-mi" onClick={cerrarMenu}>Sobre mí</a></li>
            <li className="nav-item"><a className="nav-link" href="#servicios" onClick={cerrarMenu}>Servicios</a></li>
            <li className="nav-item"><a className="nav-link" href="#enfoque" onClick={cerrarMenu}>Enfoque</a></li>
            <li className="nav-item"><a className="nav-link" href="#testimonios" onClick={cerrarMenu}>Testimonios</a></li>
            <li className="nav-item"><a className="nav-link" href="#faq" onClick={cerrarMenu}>FAQ</a></li>
            <li className="nav-item"><a className="nav-link" href="#contacto" onClick={cerrarMenu}>Contacto</a></li>
          </ul>

          <AgendarButton
            className="btn ms-3 rounded-pill"
            styles={{
              backgroundColor: "var(--primary)",
              color: "white",
              fontFamily: "'Montserrat', sans-serif",
              border: "none"
            }}
            text="Agendar cita"
          />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;