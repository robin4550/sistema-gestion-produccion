import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { ADMIN, JEFE } from "../roles.js";

export default function Navbar() {
  const { token, usuario, rol, logout, puede } = useAuth();
  const navigate = useNavigate();
  if (!token) return null;

  const salir = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <strong>Producción</strong>
      <NavLink to="/">Indicadores</NavLink>
      <NavLink to="/ordenes">Órdenes</NavLink>
      <NavLink to="/productos">Productos</NavLink>
      <NavLink to="/inventario">Inventario</NavLink>
      {puede(ADMIN, JEFE) && <NavLink to="/reportes">Reportes</NavLink>}
      {puede(ADMIN) && <NavLink to="/usuarios">Usuarios</NavLink>}
      <span className="spacer" />
      <span>{usuario} ({rol})</span>
      <button onClick={salir}>Salir</button>
    </nav>
  );
}
