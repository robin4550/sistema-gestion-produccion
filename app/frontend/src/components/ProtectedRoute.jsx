import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Sin sesión -> /login. Con sesión pero sin el rol requerido -> inicio.
export default function ProtectedRoute({ roles }) {
  const { token, rol } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(rol)) return <Navigate to="/" replace />;
  return <Outlet />;
}
