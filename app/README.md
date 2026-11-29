# Sistema Web de Gestión de Producción – Aplicación web II

Sistema web para la gestión y control de producción de una empresa metalmecánica.
Proyecto académico – Corporación Universitaria Iberoamericana, Ingeniería de Software, Bogotá D.C.
Autor: Robinson Damián Rodríguez Rodríguez

## Tecnologías
- **Back-end:** Python, Flask, API REST documentada con Swagger (Flasgger), autenticación por token y permisos por rol.
- **Front-end:** React + Vite, React Router, Context API, Hooks (`useState`, `useEffect`, `useContext`, `useReducer`) y Axios.
- **Despliegue:** Docker, Docker Compose, Nginx y Gunicorn.

## Funcionalidades
| Módulo | Descripción | Roles con escritura |
|---|---|---|
| Autenticación | Inicio de sesión, sesión global con Context API | todos |
| Productos | Registrar, consultar, actualizar y eliminar | admin, jefe (eliminar: solo admin) |
| Materias primas | Registrar, ajustar existencias, alerta de stock mínimo | admin, encargado de inventario |
| Órdenes de producción | Crear y cambiar estado | crear: admin, jefe · estado: admin, jefe, operario |
| Indicadores | Órdenes por estado y materias en alerta | lectura |
| Reportes | Reporte de producción y exportación CSV | admin, jefe |
| Usuarios | Crear usuarios y asignar rol | admin |

## Ejecución local
```bash
# Back-end (http://localhost:5000, Swagger en /apidocs)
cd backend && pip install -r requirements.txt
ADMIN_PASSWORD=... JEFE_PASSWORD=... INVENTARIO_PASSWORD=... OPERARIO_PASSWORD=... python app.py

# Front-end (http://localhost:5173)
cd frontend && cp .env.example .env && npm install && npm run dev
```
Usuarios iniciales: `admin`, `jefe`, `inventario`, `operario`. Las contraseñas se leen de variables de entorno; si no existen, el servidor genera una temporal y la imprime en consola. No se guardan credenciales en el repositorio.

## Despliegue con Docker
```bash
cp .env.example .env   # definir contraseñas reales
docker compose up --build   # aplicación en http://localhost
```

## Limitaciones actuales
- Los datos se guardan en memoria (se pierden al reiniciar). La migración a PostgreSQL con ORM está prevista.
- Token de sesión sin vencimiento; para producción usar tokens firmados con expiración y HTTPS.
- Pruebas automatizadas pendientes.

## Estado del proyecto
- [x] 1.1 Planeación
- [x] 1.3 Diseño (API REST e interfaz por rol)
- [~] 1.4 Desarrollo (versión inicial de los módulos)
- [ ] 1.5 Pruebas
- [ ] 1.6 Cierre
