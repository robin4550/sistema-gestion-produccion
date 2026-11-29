import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Interceptor de petición: agrega el token a cada solicitud
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor de respuesta: si el token no es válido, cierra la sesión
api.interceptors.response.use(
  (r) => r,
  (error) => {
    if (error.response?.status === 401 && !error.config.url.includes("/login")) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const login = (usuario, password) => api.post("/login", { usuario, password });
export const getMaterias = () => api.get("/materias-primas");
export const getOrdenes = () => api.get("/ordenes");
export const crearOrden = (data) => api.post("/ordenes", data);
export const cambiarEstado = (id, estado) => api.patch(`/ordenes/${id}/estado`, { estado });
export const getIndicadores = () => api.get("/indicadores");
export const getProductos = () => api.get("/productos");
export const crearProducto = (data) => api.post("/productos", data);
export const actualizarProducto = (id, data) => api.put(`/productos/${id}`, data);
export const eliminarProducto = (id) => api.delete(`/productos/${id}`);
export const crearMateria = (data) => api.post("/materias-primas", data);
export const ajustarStock = (id, cantidad) => api.patch(`/materias-primas/${id}/stock`, { cantidad });
export const getUsuarios = () => api.get("/usuarios");
export const crearUsuario = (data) => api.post("/usuarios", data);
export const getReporte = () => api.get("/reportes/produccion");
export default api;
