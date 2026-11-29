# Sistema Web de Gestión de Producción

Aplicación web para la gestión y el control de los procesos de producción de una empresa del sector metalmecánico.

**Proyecto:** Aplicación Web II - Actividad 4  
**Autor:** Robinson Damián Rodríguez Rodríguez  
**Institución:** Corporación Universitaria Iberoamericana  
**Programa:** Ingeniería de Software  
**Ubicación:** Bogotá D. C., Colombia

## 1. Descripción del proyecto

El sistema permite administrar los procesos relacionados con productos, materias primas, inventario y órdenes de producción. Cuenta con una interfaz web que se comunica con un backend mediante una API REST.

La aplicación implementa autenticación mediante tokens y control de acceso según los roles de usuario.

## 2. Tecnologías utilizadas

| Componente | Tecnología |
|---|---|
| Backend | Python y Flask |
| API | REST |
| Documentación API | Swagger (Flasgger) |
| Frontend | React y Vite |
| Navegación | React Router |
| Estado global | Context API |
| Solicitudes HTTP | Axios |
| Contenedores | Docker y Docker Compose |
| Servidor web | Nginx |
| Servidor de aplicaciones | Gunicorn |

## 3. Funcionalidades del sistema

| Módulo | Funcionalidad |
|---|---|
| Autenticación | Inicio de sesión y control de acceso por roles |
| Productos | Registrar, consultar, actualizar y eliminar productos |
| Materias primas | Registrar materiales, ajustar existencias y consultar alertas de stock mínimo |
| Órdenes de producción | Crear órdenes y actualizar su estado |
| Indicadores | Consultar órdenes por estado y materias primas en alerta |
| Reportes | Consultar información de producción y exportar reportes CSV |
| Usuarios | Crear usuarios y asignar roles |

### Roles del sistema

- **Administrador:** acceso administrativo y gestión de usuarios.
- **Jefe de producción:** gestión de productos y órdenes de producción.
- **Encargado de inventario:** gestión de materias primas y existencias.
- **Operario:** consulta y actualización de estados de órdenes según sus permisos.

## 4. Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Python 3.11 o superior.
- Node.js y npm.
- Git (opcional, para clonar el repositorio).
- Un navegador web actualizado.

Para ejecutar la aplicación mediante contenedores también se requiere Docker Desktop con Docker Compose.

## 5. Instalación y ejecución en Windows

La aplicación utiliza dos servicios independientes: backend y frontend. Se deben ejecutar en dos ventanas diferentes de PowerShell.

### 5.1. Preparar el backend

Desde la carpeta principal del repositorio, ejecuta:

```powershell
cd .\app\backend
```

Crear el entorno virtual:

```powershell
python -m venv .venv
```

Activar el entorno virtual:

```powershell
.\.venv\Scripts\Activate.ps1
```

Si PowerShell bloquea la activación, puedes permitirla únicamente en la sesión actual:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Instalar las dependencias:

```powershell
pip install -r requirements.txt
```

### 5.2. Configurar las variables de entorno

Antes de iniciar el backend, define las contraseñas de los usuarios iniciales en la misma ventana de PowerShell:

```powershell
$env:ADMIN_PASSWORD = "TU_CLAVE_ADMIN"
$env:JEFE_PASSWORD = "TU_CLAVE_JEFE"
$env:INVENTARIO_PASSWORD = "TU_CLAVE_INVENTARIO"
$env:OPERARIO_PASSWORD = "TU_CLAVE_OPERARIO"
```

Reemplaza los valores de ejemplo por contraseñas seguras. No publiques estas contraseñas en GitHub.

### 5.3. Iniciar el backend

Ejecuta:

```powershell
python app.py
```

Si el inicio es correcto, el backend estará disponible en:

- API: http://127.0.0.1:5000
- Documentación Swagger: http://127.0.0.1:5000/apidocs/

Mantén abierta esta ventana de PowerShell mientras utilizas la aplicación.

### 5.4. Preparar el frontend

Abre una segunda ventana de PowerShell. Desde la carpeta principal del repositorio, ejecuta:

```powershell
cd .\app\frontend
```

Crear el archivo de configuración local:

```powershell
Copy-Item .env.example .env
```

Instalar las dependencias:

```powershell
npm install
```

### 5.5. Iniciar el frontend

Ejecuta:

```powershell
npm run dev
```

Abre la aplicación desde el navegador:

http://localhost:5173/

El frontend se comunica con el backend mediante la dirección configurada en el archivo `.env`.

## 6. Usuarios y roles iniciales

El sistema contempla los siguientes usuarios iniciales:

| Usuario | Rol |
|---|---|
| admin | Administrador |
| jefe | Jefe de producción |
| inventario | Encargado de inventario |
| operario | Operario |

Las contraseñas se configuran mediante variables de entorno. No se incluyen contraseñas reales en este documento.

## 7. Ejecución mediante Docker

Si tienes Docker Desktop instalado y funcionando, puedes intentar ejecutar la aplicación mediante Docker Compose.

Desde la carpeta principal del repositorio:

```powershell
cd .\app
```

Crea el archivo de configuración:

```powershell
Copy-Item .env.example .env
```

Edita el archivo `.env` y configura las contraseñas necesarias.

Construye e inicia los servicios:

```powershell
docker compose up --build
```

La disponibilidad de esta modalidad depende de que la configuración de Docker esté correctamente instalada y validada en el equipo.

## 8. Estructura general del proyecto

```text
app/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .venv/ (entorno virtual local, no se publica)
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## 9. Consideraciones técnicas y limitaciones

- Los datos de la aplicación se almacenan actualmente en memoria, por lo que se reinician cuando se detiene o reinicia el backend.
- La autenticación utiliza tokens; se recomienda implementar expiración y mecanismos adicionales de seguridad.
- Se requiere fortalecer la persistencia de datos mediante una base de datos para un entorno de producción.
- La configuración de Docker está incluida, pero debe validarse en un entorno con Docker Desktop.
- Las pruebas automatizadas están pendientes de implementación y ejecución.

## 10. Estado del proyecto

El proyecto cuenta con una interfaz frontend en React, un backend desarrollado con Flask y módulos funcionales para la gestión de producción e inventario.

| Componente | Estado |
|---|---|
| Backend Flask | Implementado |
| API REST | Implementada |
| Documentación Swagger | Implementada |
| Frontend React | Implementado |
| Autenticación y roles | Implementados |
| Gestión de productos | Implementada |
| Gestión de inventario | Implementada |
| Órdenes de producción | Implementadas |
| Indicadores y reportes | Implementados |
| Configuración Docker | Incluida, pendiente de validación |

**Proyecto académico desarrollado como parte de la formación en Ingeniería de Software.**