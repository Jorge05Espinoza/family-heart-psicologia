import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

function ProtectedRoute({ children }) {
  const [usuario, setUsuario] = useState(undefined); // undefined = verificando, null = sin sesión

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => setUsuario(user));
    return () => unsubscribe();
  }, []);

  if (usuario === undefined) {
    return <div className="admin-loading">Verificando sesión...</div>;
  }

  if (usuario === null) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}

export default ProtectedRoute;