import { useEffect, useState } from "react";
import { getMaterias, crearMateria, ajustarStock } from "../services/api";
import { useAuth } from "../context/AuthContext.jsx";
import { ADMIN, INV } from "../roles.js";

export default function Inventario() {
  const { puede } = useAuth();
  const [materias, setMaterias] = useState([]);
  const [nueva, setNueva] = useState({ nombre: "", stock: 0, minimo: 0 });
  const [error, setError] = useState("");

  const cargar = () => getMaterias().then((r) => setMaterias(r.data));
  useEffect(() => { cargar(); }, []);

  const agregar = async (e) => {
    e.preventDefault();
    try {
      await crearMateria({ ...nueva, stock: Number(nueva.stock), minimo: Number(nueva.minimo) });
      setNueva({ nombre: "", stock: 0, minimo: 0 });
      setError("");
      cargar();
    } catch (err) {
      setError(err.response?.data?.error || "No se pudo registrar");
    }
  };

  const mover = async (id, cantidad) => {
    try {
      await ajustarStock(id, cantidad);
      setError("");
      cargar();
    } catch (err) {
      setError(err.response?.data?.error || "No se pudo ajustar el stock");
    }
  };

  return (
    <>
      <h2>Inventario de materias primas</h2>
      {puede(ADMIN, INV) && (
        <form className="card inline" onSubmit={agregar}>
          <input placeholder="Materia prima" value={nueva.nombre} onChange={(e) => setNueva({ ...nueva, nombre: e.target.value })} required />
          <input type="number" min="0" title="Stock inicial" value={nueva.stock} onChange={(e) => setNueva({ ...nueva, stock: e.target.value })} />
          <input type="number" min="0" title="Stock mínimo" value={nueva.minimo} onChange={(e) => setNueva({ ...nueva, minimo: e.target.value })} />
          <button type="submit">Registrar</button>
        </form>
      )}
      {error && <p className="error">{error}</p>}
      <table>
        <thead><tr><th>Materia prima</th><th>Stock</th><th>Mínimo</th><th>Estado</th><th></th></tr></thead>
        <tbody>
          {materias.map((m) => (
            <tr key={m.id} className={m.alerta ? "fila-alerta" : ""}>
              <td>{m.nombre}</td><td>{m.stock}</td><td>{m.minimo}</td>
              <td>{m.alerta ? "⚠ Reponer" : "OK"}</td>
              <td>
                {puede(ADMIN, INV) && (
                  <>
                    <button onClick={() => mover(m.id, 10)}>+10</button>{" "}
                    <button onClick={() => mover(m.id, -10)}>-10</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
