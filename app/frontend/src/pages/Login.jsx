import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const enviar = async (e) => {
    e.preventDefault();
    try {
      await login(usuario, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "No fue posible conectar con el servidor");
    }
  };

  return (
    <form className="card login" onSubmit={enviar}>
      <h2>Iniciar sesión</h2>
      <input placeholder="Usuario" value={usuario} onChange={(e) => setUsuario(e.target.value)} required />
      <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
      {error && <p className="error">{error}</p>}
      <button type="submit">Entrar</button>
    </form>
  );
}
