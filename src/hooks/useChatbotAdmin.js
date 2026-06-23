import { useState, useCallback, useEffect } from "react";

const API_URL = "https://pickmeapi.somee.com/api/ChatbotAdmin";
const CLAVE_ESCUELA = 3;

export function useChatbotAdmin() {
  const [nodos, setNodos] = useState([]);
  const [acciones, setAcciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarArbol = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/arbol?claveEscuela=${CLAVE_ESCUELA}`);
      if (!res.ok) throw new Error("No se pudo cargar el menú");
      setNodos(await res.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }, []);

  const cargarAcciones = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/acciones`);
      if (!res.ok) throw new Error("No se pudieron cargar las acciones");
      setAcciones(await res.json());
    } catch (err) {
      console.error("Error cargando acciones:", err);
    }
  }, []);

  useEffect(() => {
    cargarArbol();
    cargarAcciones();
  }, [cargarArbol, cargarAcciones]);

  const crearNodo = useCallback(async (nodo) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...nodo, claveEscuela: CLAVE_ESCUELA }),
    });
    if (!res.ok) throw new Error("No se pudo crear la opción");
    await cargarArbol();
  }, [cargarArbol]);

  const editarNodo = useCallback(async (id, nodo) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nodo),
    });
    if (!res.ok) throw new Error("No se pudo guardar el cambio");
    await cargarArbol();
  }, [cargarArbol]);

  const eliminarNodo = useCallback(async (id) => {
    const res = await fetch(`${API_URL}/${id}?claveEscuela=${CLAVE_ESCUELA}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("No se pudo eliminar la opción");
    await cargarArbol();
  }, [cargarArbol]);

  return { nodos, acciones, cargando, error, crearNodo, editarNodo, eliminarNodo, recargar: cargarArbol };
}