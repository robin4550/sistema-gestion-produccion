import { useEffect, useReducer, useState } from "react";
import { getProductos, crearProducto, actualizarProducto, eliminarProducto } from "../services/api";
import { useAuth } from "../context/AuthContext.jsx";
import { ADMIN, JEFE } from "../roles.js";

// useReducer para el estado del formulario (varios campos + modo edición)
const vacio = { id: null, nombre: "", descripcion: "", stock: 0 };
function formReducer(state, action) {
  switch (action.type) {
    case "CAMPO":
      return { ...state, [action.campo]: action.valor };
    case "EDITAR":
      return { ...action.producto };
    case "LIMPIAR":
      return vacio;
    default:
      return state;
  }
}

export default function Productos() {
  const { puede } = useAuth();
  const [productos, setProductos] = useState([]);
  const [form, dispatch] = useReducer(formReducer, vacio);
  const [error, setError] = useState("");

  const cargar = () => getProductos().then((r) => setProductos(r.data));
  useEffect(() => { cargar(); }, []);

  const guardar = async (e) => {
    e.preventDefault();
    const datos = { nombre: form.nombre, descripcion: form.descripcion, stock: Number(form.stock) };
    try {
      if (form.id) await actualizarProducto(form.id, datos);
      else await crearProducto(datos);
      dispatch({ type: "LIMPIAR" });
      setError("");
      cargar();
    } catch (err) {
      setError(err.response?.data?.error || "No se pudo guardar el producto");
    }
  };

  const borrar = async (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;
    try {
      await eliminarProducto(id);
      cargar();
    } catch (err) {
      setError(err.response?.data?.error || "No se pudo eliminar");
    }
  };

  const campo = (c) => (e) => dispatch({ type: "CAMPO", campo: c, valor: e.target.value });

  return (
    <>
      <h2>Productos</h2>
      {puede(ADMIN, JEFE) && (
        <form className="card inline" onSubmit={guardar}>
          <input placeholder="Nombre" value={form.nombre} onChange={campo("nombre")} required />
          <input placeholder="Descripción" value={form.descripcion} onChange={campo("descripcion")} />
          <input type="number" min="0" value={form.stock} onChange={campo("stock")} />
          <button type="submit">{form.id ? "Actualizar" : "Registrar"}</button>
          {form.id && <button type="button" onClick={() => dispatch({ type: "LIMPIAR" })}>Cancelar</button>}
        </form>
      )}
      {error && <p className="error">{error}</p>}
      <table>
        <thead><tr><th>Producto</th><th>Descripción</th><th>Terminados</th><th></th></tr></thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td><td>{p.descripcion}</td><td>{p.stock}</td>
              <td>
                {puede(ADMIN, JEFE) && <button onClick={() => dispatch({ type: "EDITAR", producto: p })}>Editar</button>}{" "}
                {puede(ADMIN) && <button onClick={() => borrar(p.id)}>Eliminar</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
