import { useEffect, useState } from "react";
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase";

function Bloqueos() {
  const [bloqueos, setBloqueos] = useState([]);
  const [fecha, setFecha] = useState("");
  const [motivo, setMotivo] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "bloqueos"), orderBy("fecha"));
    const unsubscribe = onSnapshot(q, (snap) => {
      setBloqueos(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleAgregar = async (e) => {
    e.preventDefault();
    if (!fecha) return;
    setGuardando(true);
    try {
      await addDoc(collection(db, "bloqueos"), { fecha, motivo: motivo || "" });
      setFecha("");
      setMotivo("");
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (id) => {
    await deleteDoc(doc(db, "bloqueos", id));
  };

  return (
    <div className="admin-section">
      <h2 className="admin-section-title">Días bloqueados</h2>
      <p className="admin-section-desc">
        Agrega aquí vacaciones, días festivos o cualquier fecha en la que no atiendas —
        esos días dejarán de mostrarse como disponibles para agendar.
      </p>

      <form className="admin-form-row" onSubmit={handleAgregar}>
        <div>
          <label className="admin-login-label">Fecha</label>
          <input
            type="date"
            className="admin-login-input"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            required
          />
        </div>
        <div style={{ flex: 1 }}>
          <label className="admin-login-label">Motivo (opcional)</label>
          <input
            type="text"
            className="admin-login-input"
            placeholder="Ej. Vacaciones"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
          />
        </div>
        <button type="submit" className="admin-login-btn admin-btn-inline" disabled={guardando}>
          {guardando ? "Agregando..." : "Bloquear día"}
        </button>
      </form>

      <ul className="admin-list">
        {bloqueos.length === 0 && <p className="admin-section-desc">No hay días bloqueados.</p>}
        {bloqueos.map((b) => (
          <li key={b.id} className="admin-list-item">
            <div>
              <span className="admin-list-fecha">{b.fecha}</span>
              {b.motivo && <span className="admin-list-motivo"> — {b.motivo}</span>}
            </div>
            <button className="admin-list-delete" onClick={() => handleEliminar(b.id)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Bloqueos;