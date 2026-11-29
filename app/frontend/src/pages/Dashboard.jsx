import { useEffect, useState } from "react";
import { getIndicadores } from "../services/api";

export default function Dashboard() {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);

  // useEffect con [] se ejecuta una sola vez al montar el componente
  useEffect(() => {
    getIndicadores()
      .then((r) => setDatos(r.data))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) return <p>Cargando indicadores...</p>;
  if (!datos) return <p className="error">No se pudieron cargar los indicadores.</p>;

  return (
    <>
      <h2>Indicadores de producción</h2>
      <div className="grid">
        {Object.entries(datos.ordenes).map(([estado, n]) => (
          <div className="card kpi" key={estado}><span>{n}</span>{estado}</div>
        ))}
        <div className={`card kpi ${datos.materias_en_alerta ? "alerta" : ""}`}>
          <span>{datos.materias_en_alerta}</span>materias en alerta
        </div>
      </div>
    </>
  );
}
