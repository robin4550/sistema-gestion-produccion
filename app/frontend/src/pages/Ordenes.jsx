import { useEffect, useState } from "react";
import { getOrdenes, crearOrden, cambiarEstado } from "../services/api";
import { useAuth } from "../context/AuthContext.jsx";
import { ADMIN, JEFE } from "../roles.js";

const ESTADOS = ["pendiente", "en proceso", "terminada"];

export default function Ordenes() {
  const { puede } = useAuth();
  const [ordenes, setOrdenes] = useState([]);
  const [producto, setProducto] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [error, setError] = useState("");

  const cargar = () => getOrdenes().then((r) => setOrdenes(r.data));
  useEffect(() => { cargar(); }, []);

  const agregar = async (e) => {
    e.preventDefault();
    try {
      await crearOrden({ producto, cantidad: Number(cantidad) });
      setProducto(""); setCantidad(1); setError("");
      cargar();
    } catch (err) {
      setError(err.response?.data?.error || "Error al crear la orden");
    }
  };

  const actualizar = async (id, estado) => {
    await cambiarEstado(id, estado);
    cargar();
  };

  return (
    <>
      <h2>Órdenes de producción</h2>
      {puede(ADMIN, JEFE) && (
      <form className="card inline" onSubmit={agregar}>
        <input placeholder="Producto" value={producto} onChange={(e) => setProducto(e.target.value)} required />
        <input type="number" min="1" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
        <button type="submit">Crear orden</button>
      </form>
      )}
      {error && <p className="error">{error}</p>}
      <table>
        <thead><tr><th>#</th><th>Producto</th><th>Cant.</th><th>Fecha</th><th>Estado</th></tr></thead>
        <tbody>
          {ordenes.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td><td>{o.producto}</td><td>{o.cantidad}</td><td>{o.fecha}</td>
              <td>
                <select value={o.estado} onChange={(e) => actualizar(o.id, e.target.value)}>
                  {ESTADOS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
