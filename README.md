# Sistema de Gestión de Producción

Sistema web académico orientado a la gestión y el control de los procesos de producción de una empresa del sector metalmecánico.

**Proyecto:** Proyecto de Software
**Autor:** Robinson Damián Rodríguez Rodríguez
**Institución:** Corporación Universitaria Iberoamericana
**Programa:** Ingeniería de Software
**Ubicación:** Bogotá D. C., Colombia

## Descripción del repositorio

Este repositorio contiene el proyecto de gestión de producción y la integración de una nueva versión desarrollada como parte de la Actividad 4.

La nueva aplicación se encuentra en la carpeta `app/` y utiliza una arquitectura con frontend y backend independientes.

## Tecnologías

- Python y Flask para el backend.
- API REST para la comunicación entre servicios.
- React y Vite para el frontend.
- React Router y Context API.
- Axios para las solicitudes HTTP.
- Swagger (Flasgger) para documentar la API.
- Docker, Docker Compose y Nginx para la configuración de despliegue.

## Funcionalidades principales

- Inicio de sesión y control de acceso por roles.
- Administración de productos.
- Gestión de materias primas y existencias.
- Alertas de stock mínimo.
- Creación y seguimiento de órdenes de producción.
- Consulta de indicadores de producción.
- Generación de reportes y exportación CSV.
- Administración de usuarios.

## Estructura del repositorio

```text
sistema-gestion-produccion/
├── README.md
└── app/
    ├── README.md
    ├── .env.example
    ├── docker-compose.yml
    ├── backend/
    │   ├── app.py
    │   ├── requirements.txt
    │   └── Dockerfile
    └── frontend/
        ├── package.json
        ├── package-lock.json
        ├── vite.config.js
        ├── Dockerfile
        └── src/
            ├── components/
            ├── context/
            ├── pages/
            └── services/
```

## Instalación y ejecución

Los requisitos, la configuración de variables de entorno y las instrucciones para ejecutar el sistema se encuentran en la documentación de la aplicación:

[Consultar guía de instalación y ejecución](app/README.md).

## Consideraciones técnicas

- El frontend y el backend se ejecutan como servicios independientes durante el desarrollo local.
- Los datos de la nueva versión se almacenan actualmente en memoria y se restablecen al reiniciar el backend.
- La configuración Docker está incluida, pero aún debe validarse en un entorno con Docker instalado.
- Para un despliegue público se requiere fortalecer la autenticación, la persistencia de datos y la seguridad.

## Estado del proyecto

Proyecto académico en desarrollo. La documentación y las funcionalidades se actualizarán conforme avance el proceso de integración, pruebas y validación.
