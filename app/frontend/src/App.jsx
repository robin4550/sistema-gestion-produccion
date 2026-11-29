import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Ordenes from "./pages/Ordenes.jsx";
import Inventario from "./pages/Inventario.jsx";
import Productos from "./pages/Productos.jsx";
import Usuarios from "./pages/Usuarios.jsx";
import Reportes from "./pages/Reportes.jsx";
import { ADMIN, JEFE } from "./roles.js";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/ordenes" element={<Ordenes />} />
            <Route path="/inventario" element={<Inventario />} />
            <Route path="/productos" element={<Productos />} />
          </Route>
          <Route element={<ProtectedRoute roles={[ADMIN, JEFE]} />}>
            <Route path="/reportes" element={<Reportes />} />
          </Route>
          <Route element={<ProtectedRoute roles={[ADMIN]} />}>
            <Route path="/usuarios" element={<Usuarios />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
