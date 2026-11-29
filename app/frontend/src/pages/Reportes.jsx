import { useEffect, useState } from "react";
import { getReporte } from "../services/api";

export default function Reportes() {
  const [reporte, setReporte] = useState(null);
  useEffect(() => { getReporte().then((r) => setReporte(r.data)); }, []);

  // Exporta las órdenes a CSV desde el navegador
  const descargarCSV = () => {
    const filas = [["id", "producto", "cantidad", "estado", "fecha"],
      ...reporte.ordenes.map((o) => [o.id, o.producto, o.cantidad, o.estado, o.fecha])];
    const csv = filas.map((f) => f.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `reporte_produccion_${reporte.generado}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!reporte) return <p>Cargando reporte...</p>;
  return (
    <>
      <h2>Reporte de producción ({reporte.generado})</h2>
      <button onClick={descargarCSV}>Descargar órdenes (CSV)</button>
      <h3>Materias primas por debajo del mínimo</h3>
      {reporte.materias_en_alerta.length === 0 ? <p>Sin alertas.</p> : (
        <table>
          <thead><tr><th>Materia prima</th><th>Stock</th><th>Mínimo</th></tr></thead>
          <tbody>{reporte.materias_en_alerta.map((m) => <tr key={m.id} className="fila-alerta"><td>{m.nombre}</td><td>{m.stock}</td><td>{m.minimo}</td></tr>)}</tbody>
        </table>
      )}
      <h3>Órdenes de producción</h3>
      <table>
        <thead><tr><th>#</th><th>Producto</th><th>Cant.</th><th>Estado</th><th>Fecha</th></tr></thead>
        <tbody>{reporte.ordenes.map((o) => <tr key={o.id}><td>{o.id}</td><td>{o.producto}</td><td>{o.cantidad}</td><td>{o.estado}</td><td>{o.fecha}</td></tr>)}</tbody>
      </table>
    </>
  );
}
