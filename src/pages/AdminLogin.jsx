import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function AdminLogin() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);
    try {
      await signInWithEmailAndPassword(auth, correo, password);
      navigate("/admin/panel");
    } catch (err) {
      setError("Correo o contraseña incorrectos.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="admin-login-wrap">
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <h1 className="admin-login-title">Panel de administración</h1>
        <p className="admin-login-subtitle">Family Heart · Acceso privado</p>

        <label className="admin-login-label">Correo electrónico</label>
        <input
          type="email"
          className="admin-login-input"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />

        <label className="admin-login-label">Contraseña</label>
        <input
          type="password"
          className="admin-login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="admin-login-error">{error}</p>}

        <button type="submit" className="admin-login-btn" disabled={cargando}>
          {cargando ? "Entrando..." : "Iniciar sesión"}
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;