# Sistema Web de GestiÃ³n de ProducciÃ³n

AplicaciÃ³n web para la gestiÃ³n y el control de los procesos de producciÃ³n de una empresa del sector metalmecÃ¡nico.

**Proyecto:** AplicaciÃ³n Web II - Actividad 4
**Autor:** Robinson DamiÃ¡n RodrÃ­guez RodrÃ­guez
**InstituciÃ³n:** CorporaciÃ³n Universitaria Iberoamericana
**Programa:** IngenierÃ­a de Software
**UbicaciÃ³n:** BogotÃ¡ D. C., Colombia

## 1. DescripciÃ³n del proyecto

El sistema permite administrar los procesos relacionados con productos, materias primas, inventario y Ã³rdenes de producciÃ³n. Cuenta con una interfaz web que se comunica con un backend mediante una API REST.

La aplicaciÃ³n implementa autenticaciÃ³n mediante tokens y control de acceso segÃºn los roles de usuario.

## 2. TecnologÃ­as utilizadas

| Componente | TecnologÃ­a |
|---|---|
| Backend | Python y Flask |
| API | REST |
| DocumentaciÃ³n API | Swagger (Flasgger) |
| Frontend | React y Vite |
| NavegaciÃ³n | React Router |
| Estado global | Context API |
| Solicitudes HTTP | Axios |
| Contenedores | Docker y Docker Compose |
| Servidor web | Nginx |
| Servidor de aplicaciones | Gunicorn |

## 3. Funcionalidades del sistema

| MÃ³dulo | Funcionalidad |
|---|---|
| AutenticaciÃ³n | Inicio de sesiÃ³n y control de acceso por roles |
| Productos | Registrar, consultar, actualizar y eliminar productos |
| Materias primas | Registrar materiales, ajustar existencias y consultar alertas de stock mÃ­nimo |
| Ã“rdenes de producciÃ³n | Crear Ã³rdenes y actualizar su estado |
| Indicadores | Consultar Ã³rdenes por estado y materias primas en alerta |
| Reportes | Consultar informaciÃ³n de producciÃ³n y exportar reportes CSV |
| Usuarios | Crear usuarios y asignar roles |

### Roles del sistema

- **Administrador:** acceso administrativo y gestiÃ³n de usuarios.
- **Jefe de producciÃ³n:** gestiÃ³n de productos y Ã³rdenes de producciÃ³n.
- **Encargado de inventario:** gestiÃ³n de materias primas y existencias.
- **Operario:** consulta y actualizaciÃ³n de estados de Ã³rdenes segÃºn sus permisos.

## 4. Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Python 3.11 o superior.
- Node.js y npm.
- Git (opcional, para clonar el repositorio).
- Un navegador web actualizado.

Para ejecutar la aplicaciÃ³n mediante contenedores tambiÃ©n se requiere Docker Desktop con Docker Compose.

## 5. InstalaciÃ³n y ejecuciÃ³n en Windows

La aplicaciÃ³n utiliza dos servicios independientes: backend y frontend. Se deben ejecutar en dos ventanas diferentes de PowerShell.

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

Si PowerShell bloquea la activaciÃ³n, puedes permitirla Ãºnicamente en la sesiÃ³n actual:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Instalar las dependencias:

```powershell
pip install -r requirements.txt
```

### 5.2. Configurar las variables de entorno

Antes de iniciar el backend, define las contraseÃ±as de los usuarios iniciales en la misma ventana de PowerShell:

```powershell
$env:ADMIN_PASSWORD = "TU_CLAVE_ADMIN"
$env:JEFE_PASSWORD = "TU_CLAVE_JEFE"
$env:INVENTARIO_PASSWORD = "TU_CLAVE_INVENTARIO"
$env:OPERARIO_PASSWORD = "TU_CLAVE_OPERARIO"
```

Reemplaza los valores de ejemplo por contraseÃ±as seguras. No publiques estas contraseÃ±as en GitHub.

### 5.3. Iniciar el backend

Ejecuta:

```powershell
python app.py
```

Si el inicio es correcto, el backend estarÃ¡ disponible en:

- API: http://127.0.0.1:5000
- DocumentaciÃ³n Swagger: http://127.0.0.1:5000/apidocs/

MantÃ©n abierta esta ventana de PowerShell mientras utilizas la aplicaciÃ³n.

### 5.4. Preparar el frontend

Abre una segunda ventana de PowerShell y ejecuta:

```powershell
cd C:\Users\robin\Desktop\sistema-produccion-github\app\frontend
```

Crear el archivo de configuraciÃ³n local:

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

Abre la aplicaciÃ³n desde el navegador:

http://localhost:5173/

El frontend se comunica con el backend mediante la direcciÃ³n configurada en el archivo `.env`.

## 6. Usuarios y roles iniciales

El sistema contempla los siguientes usuarios iniciales:

| Usuario | Rol |
|---|---|
| admin | Administrador |
| jefe | Jefe de producciÃ³n |
| inventario | Encargado de inventario |
| operario | Operario |

Las contraseÃ±as se configuran mediante variables de entorno. No se incluyen contraseÃ±as reales en este documento.

## 7. EjecuciÃ³n mediante Docker

Si tienes Docker Desktop instalado y funcionando, puedes intentar ejecutar la aplicaciÃ³n mediante Docker Compose.

Desde la carpeta `app`:

```powershell
cd C:\Users\robin\Desktop\sistema-produccion-github\app
```

Crea el archivo de configuraciÃ³n:

```powershell
Copy-Item .env.example .env
```

Edita el archivo `.env` y configura las contraseÃ±as necesarias.

Construye e inicia los servicios:

```powershell
docker compose up --build
```

La disponibilidad de esta modalidad depende de que la configuraciÃ³n de Docker estÃ© correctamente instalada y validada en el equipo.

## 8. Estructura general del proyecto

```text
app/
â”œâ”€â”€ backend/
â”‚   â”œâ”€â”€ app.py
â”‚   â”œâ”€â”€ requirements.txt
â”‚   â””â”€â”€ ...
â”œâ”€â”€ frontend/
â”‚   â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ ...
â”œâ”€â”€ docker-compose.yml
â”œâ”€â”€ .env.example
â””â”€â”€ README.md
```

## 9. Consideraciones tÃ©cnicas y limitaciones

- Los datos de la aplicaciÃ³n se almacenan actualmente en memoria, por lo que se reinician cuando se detiene o reinicia el backend.
- La autenticaciÃ³n utiliza tokens; se recomienda implementar expiraciÃ³n y mecanismos adicionales de seguridad.
- Se requiere fortalecer la persistencia de datos mediante una base de datos para un entorno de producciÃ³n.
- La configuraciÃ³n de Docker estÃ¡ incluida, pero debe validarse en un entorno con Docker Desktop.
- Las pruebas automatizadas estÃ¡n pendientes de implementaciÃ³n y ejecuciÃ³n.

## 10. Estado del proyecto

El proyecto cuenta con una interfaz frontend en React, un backend desarrollado con Flask y mÃ³dulos funcionales para la gestiÃ³n de producciÃ³n e inventario.

| Componente | Estado |
|---|---|
| Backend Flask | Implementado |
| API REST | Implementada |
| DocumentaciÃ³n Swagger | Implementada |
| Frontend React | Implementado |
| AutenticaciÃ³n y roles | Implementados |
| GestiÃ³n de productos | Implementada |
| GestiÃ³n de inventario | Implementada |
| Ã“rdenes de producciÃ³n | Implementadas |
| Indicadores y reportes | Implementados |
| ConfiguraciÃ³n Docker | Incluida, pendiente de validaciÃ³n |

**Proyecto acadÃ©mico desarrollado como parte de la formaciÃ³n en IngenierÃ­a de Software.**
