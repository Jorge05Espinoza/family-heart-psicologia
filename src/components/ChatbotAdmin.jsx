// pages/ChatbotAdmin.jsx
//
// Panel de administración del chatbot. Ruta sugerida: /admin/chatbot
// Aquí el encargado de la escuela gestiona categorías, textos y acciones
// sin tocar código ni la base de datos directamente.

import { useState, useMemo } from "react";
import { useChatbotAdmin } from "../hooks/useChatbotAdmin";
import "./ChatbotAdmin.css";

const NODO_VACIO = {
  id: null,
  parentId: null,
  keyword: "",
  labelUsuario: "",
  tipo: "texto", // 'submenu' | 'texto' | 'accion'
  respuesta: "",
  accion: "",
  requiereIdentidad: false,
  orden: 1,
  activo: true,
};

function ChatbotAdmin() {
  const [seleccionado, setSeleccionado] = useState(null);
  const [form, setForm] = useState(null);
  const [expandido, setExpandido] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState(null);
 const { nodos, acciones, cargando, error, crearNodo, editarNodo, eliminarNodo } = useChatbotAdmin();
  const hijosDe = useMemo(() => {
    const mapa = {};
    nodos.forEach((n) => {
      const key = n.parentId ?? "__root__";
      if (!mapa[key]) mapa[key] = [];
      mapa[key].push(n);
    });
    Object.values(mapa).forEach((arr) => arr.sort((a, b) => a.orden - b.orden));
    return mapa;
  }, [nodos]);

  const mostrarAviso = (texto, tipo = "exito") => {
    setAviso({ texto, tipo });
    setTimeout(() => setAviso(null), 2800);
  };

  const abrirNuevo = (parentId) => {
    setSeleccionado(null);
    setForm({ ...NODO_VACIO, parentId });
  };

  const abrirEditar = (nodo) => {
    setSeleccionado(nodo.id);
    setForm({ ...nodo });
  };

  const cancelar = () => {
    setSeleccionado(null);
    setForm(null);
  };

  const guardar = async () => {
    if (!form.labelUsuario.trim() || !form.keyword.trim()) {
      mostrarAviso("Completa el texto del botón y la palabra clave.", "error");
      return;
    }
    setGuardando(true);
    try {
      if (seleccionado) {
        await editarNodo(seleccionado, form);
        mostrarAviso("Opción actualizada correctamente.");
      } else {
        await crearNodo(form);
        if (form.parentId) setExpandido((prev) => ({ ...prev, [form.parentId]: true }));
        mostrarAviso("Opción creada correctamente.");
      }
      cancelar();
    } catch (err) {
      mostrarAviso(err.message, "error");
    } finally {
      setGuardando(false);
    }
  };

  const eliminar = async (nodo) => {
    const tieneHijos = (hijosDe[nodo.id] || []).length > 0;
    const confirmacion = tieneHijos
      ? `"${nodo.labelUsuario}" tiene sub-opciones. ¿Eliminar todo?`
      : `¿Eliminar "${nodo.labelUsuario}"?`;
    if (!window.confirm(confirmacion)) return;
    try {
      await eliminarNodo(nodo.id);
      if (seleccionado === nodo.id) cancelar();
      mostrarAviso("Opción eliminada.");
    } catch (err) {
      mostrarAviso(err.message, "error");
    }
  };

  const renderArbol = (parentId = "__root__", nivel = 0) => {
    const hijos = hijosDe[parentId] || [];
    return (
      <div className="admin-arbol-nivel" style={{ paddingLeft: nivel > 0 ? 20 : 0 }}>
        {hijos.map((nodo) => {
          const tieneHijos = (hijosDe[nodo.id] || []).length > 0;
          const abierto = expandido[nodo.id];
          return (
            <div key={nodo.id}>
              <div className={`admin-nodo-row ${seleccionado === nodo.id ? "activo" : ""}`}>
                <button
                  className="admin-toggle"
                  onClick={() => setExpandido((p) => ({ ...p, [nodo.id]: !abierto }))}
                  aria-label={abierto ? "Contraer" : "Expandir"}
                >
                  {tieneHijos ? (abierto ? "▾" : "▸") : ""}
                </button>

                <span className={`admin-badge badge-${nodo.tipo}`}>{nodo.tipo}</span>

                <button className="admin-nodo-label" onClick={() => abrirEditar(nodo)}>
                  {nodo.labelUsuario}
                  {!nodo.activo && <span className="admin-inactivo"> (oculto)</span>}
                </button>

                <div className="admin-nodo-acciones">
                  <button
                    className="admin-icon-btn"
                    title="Agregar sub-opción"
                    onClick={() => abrirNuevo(nodo.id)}
                  >
                    +
                  </button>
                  <button
                    className="admin-icon-btn danger"
                    title="Eliminar"
                    onClick={() => eliminar(nodo)}
                  >
                    🗑
                  </button>
                </div>
              </div>

              {abierto && renderArbol(nodo.id, nivel + 1)}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1>Configuración del chatbot</h1>
        <p>Administra las opciones que ve el usuario en el chat de la página.</p>
      </header>

      {aviso && <div className={`admin-aviso ${aviso.tipo}`}>{aviso.texto}</div>}

      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-sidebar-header">
            <span>Menú del chatbot</span>
            <button className="admin-btn-primary small" onClick={() => abrirNuevo(null)}>
              + Categoría
            </button>
          </div>

          {cargando && <p className="admin-info">Cargando...</p>}
          {error && <p className="admin-info error">{error}</p>}
          {!cargando && !error && renderArbol()}
        </aside>

        <main className="admin-main">
          {!form && (
            <div className="admin-vacio">
              <p>Selecciona una opción del menú para editarla,</p>
              <p>o crea una nueva categoría desde el botón de arriba.</p>
            </div>
          )}

          {form && (
            <div className="admin-form">
              <h2>{seleccionado ? "Editar opción" : "Nueva opción"}</h2>

              <div className="admin-campo">
                <label>Tipo de opción</label>
                <div className="admin-tipo-selector">
                  {["submenu", "texto", "accion"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`admin-tipo-card ${form.tipo === t ? "activo" : ""}`}
                      onClick={() => setForm({ ...form, tipo: t })}
                    >
                      <strong>
                        {t === "submenu" && "Sub-menú"}
                        {t === "texto" && "Texto fijo"}
                        {t === "accion" && "Datos del alumno"}
                      </strong>
                      <span>
                        {t === "submenu" && "Muestra más botones"}
                        {t === "texto" && "Responde un mensaje"}
                        {t === "accion" && "Consulta información real"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-fila">
                <div className="admin-campo">
                  <label>Texto del botón</label>
                  <input
                    type="text"
                    value={form.labelUsuario}
                    onChange={(e) => setForm({ ...form, labelUsuario: e.target.value })}
                    placeholder="Ej: Precio del uniforme"
                  />
                </div>
                <div className="admin-campo">
                  <label>Palabra clave</label>
                  <input
                    type="text"
                    value={form.keyword}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        keyword: e.target.value.toLowerCase().replace(/\s+/g, "_"),
                      })
                    }
                    placeholder="Ej: uniformes_precio"
                    className="admin-mono"
                  />
                </div>
              </div>

              {form.tipo === "texto" && (
                <div className="admin-campo">
                  <label>Respuesta del chatbot</label>
                  <textarea
                    rows={4}
                    value={form.respuesta}
                    onChange={(e) => setForm({ ...form, respuesta: e.target.value })}
                    placeholder="Escribe el mensaje que verá el usuario..."
                  />
                </div>
              )}

              {form.tipo === "accion" && (
                <div className="admin-campo">
                  <label>¿Qué información debe mostrar?</label>
                  <div className="admin-acciones-lista">
                      {acciones.length === 0 ? (
                        <p className="admin-ayuda">Cargando acciones disponibles...</p>
                      ) : (
                        acciones.map((a) => (
                          <button
                            key={a.claveAccion}
                            type="button"
                            className={`admin-accion-item ${form.accion === a.claveAccion ? "activo" : ""}`}
                            onClick={() => setForm({ ...form, accion: a.claveAccion, requiereIdentidad: a.requiereIdentidad })}
                          >
                            <span className="admin-accion-codigo">{a.label}</span>
                            <span className="admin-accion-desc">{a.descripcion}</span>
                          </button>
                        ))
                      )}
                  </div>
                  <p className="admin-ayuda">
                    Esta lista la define el equipo de desarrollo. Si necesitas un dato que no
                    aparece aquí, pide que lo agreguen una vez y quedará disponible siempre.
                  </p>
                </div>
              )}

              <div className="admin-fila">
                <div className="admin-campo">
                  <label>Orden</label>
                  <input
                    type="number"
                    min={1}
                    value={form.orden}
                    onChange={(e) => setForm({ ...form, orden: parseInt(e.target.value) || 1 })}
                  />
                </div>
                <div className="admin-campo">
                  <label>Estado</label>
                  <select
                    value={form.activo ? "1" : "0"}
                    onChange={(e) => setForm({ ...form, activo: e.target.value === "1" })}
                  >
                    <option value="1">Activo (visible)</option>
                    <option value="0">Inactivo (oculto)</option>
                  </select>
                </div>
              </div>

              <div className="admin-form-footer">
                <button className="admin-btn-secondary" onClick={cancelar} disabled={guardando}>
                  Cancelar
                </button>
                <button className="admin-btn-primary" onClick={guardar} disabled={guardando}>
                  {guardando ? "Guardando..." : "Guardar"}
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default ChatbotAdmin;