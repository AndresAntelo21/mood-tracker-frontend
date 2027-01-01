# Mood Tracker frontend

Aplicación React + Vite + Tailwind basada en el diseño del reto. Incluye registro, acceso, personalización, seguimiento diario y gráfica. Requiere el proyecto `backend` vecino.

## Desarrollo

1. Inicia primero el backend (ver su README).
2. Ejecuta `npm install` y `npm run dev` en esta carpeta.
3. Abre la URL de red que muestra Vite en el teléfono, conectado a la misma Wi-Fi.

Vite envía `/backend` al servidor local en el puerto 3000. Para un despliegue independiente, configura `VITE_API_BASE_URL` con la URL absoluta de la API antes de compilar (`npm run build`) y configura `FRONTEND_ORIGIN` en el backend. Este proyecto es una base de desarrollo: antes de publicar configura HTTPS, un almacenamiento de sesión apropiado y una infraestructura de producción.

Los archivos y diseños originales del reto no deben publicarse fuera de lo permitido por la licencia de Frontend Mentor.
