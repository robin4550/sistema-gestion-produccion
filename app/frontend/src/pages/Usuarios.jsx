import { useEffect, useState } from "react";
import { getUsuarios, crearUsuario } from "../services/api";
import { ROLES, OPER } from "../roles.js";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({ usuario: "", password: "", rol: OPER });
  const [error, setError] = useState("");

  const cargar = () => getUsuarios().then((r) => setUsuarios(r.data));
  useEffect(() => { cargar(); }, []);

  const crear = async (e) => {
    e.preventDefault();
    try {
      await crearUsuario(form);
      setForm({ usuario: "", password: "", rol: OPER });
      setError("");
      cargar();
    } catch (err) {
      setError(err.response?.data?.error || "No se pudo crear el usuario");
    }
  };

  return (
    <>
      <h2>Administración de usuarios</h2>
      <form className="card inline" onSubmit={crear}>
        <input placeholder="Usuario" value={form.usuario} onChange={(e) => setForm({ ...form, usuario: e.target.value })} required />
        <input type="password" placeholder="Contraseña (mín. 8)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <select value={form.rol} onChange={(e) => setForm({ ...form, rol: e.target.value })}>
          {ROLES.map((r) => <option key={r}>{r}</option>)}
        </select>
        <button type="submit">Crear</button>
      </form>
      {error && <p className="error">{error}</p>}
      <table>
        <thead><tr><th>Usuario</th><th>Rol</th></tr></thead>
        <tbody>{usuarios.map((u) => <tr key={u.usuario}><td>{u.usuario}</td><td>{u.rol}</td></tr>)}</tbody>
      </table>
    </>
  );
}
