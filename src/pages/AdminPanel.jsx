import { useState } from "react";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import HorarioGeneral from "../components/admin/HorarioGeneral";
import Bloqueos from "../components/admin/Bloqueos";
import CitasList from "../components/admin/CitasList";
import AdminCalendarView from "../components/admin/AdminCalendarView";
import NuevaCitaModal from "../components/admin/NuevaCitaModal";

function AdminPanel() {
  const [tab, setTab] = useState("citas");
  const [mostrarNuevaCita, setMostrarNuevaCita] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/admin");
  };

  return (
    <div className="admin-panel-wrap">
      <header className="admin-panel-header">
        <h1>Panel de citas — Family Heart</h1>
        <div className="admin-header-btns">
          <button className="admin-btn-confirmar" onClick={() => setMostrarNuevaCita(true)}>
            + Nueva cita
          </button>
          <button className="admin-logout-btn" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <nav className="admin-tabs">
        <button className={`admin-tab-btn ${tab === "citas" ? "active" : ""}`} onClick={() => setTab("citas")}>
          Citas
        </button>
        <button className={`admin-tab-btn ${tab === "calendario" ? "active" : ""}`} onClick={() => setTab("calendario")}>
          Calendario
        </button>
        <button className={`admin-tab-btn ${tab === "horario" ? "active" : ""}`} onClick={() => setTab("horario")}>
          Horario general
        </button>
        <button className={`admin-tab-btn ${tab === "bloqueos" ? "active" : ""}`} onClick={() => setTab("bloqueos")}>
          Días bloqueados
        </button>
      </nav>

      <div className="admin-tab-content">
        {tab === "citas" && <CitasList />}
        {tab === "calendario" && <AdminCalendarView />}
        {tab === "horario" && <HorarioGeneral />}
        {tab === "bloqueos" && <Bloqueos />}
      </div>

      {mostrarNuevaCita && (
        <NuevaCitaModal
          onClose={() => setMostrarNuevaCita(false)}
          onCreada={() => {}}
        />
      )}
    </div>
  );
}

export default AdminPanel;