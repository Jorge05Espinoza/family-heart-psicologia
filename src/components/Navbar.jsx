function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top shadow-sm" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <a className="navbar-brand fw-light" style={{ color: "#7E6A8C", fontSize: "1.5rem" }}>
          Psicóloga Profesional
        </a>

        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#inicio">Inicio</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#sobre-mi">Sobre mí</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#servicios">Servicios</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#contacto">Contacto</a>
            </li>
          </ul>

          <a
            className="btn ms-3 rounded-pill"
            href="#agendar"
            style={{ backgroundColor: "#7E6A8C", color: "white" }}>
            Agendar
          </a>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;