# Mood Tracker

Aplicación full stack para registrar el estado de ánimo, las emociones, una reflexión y las horas de sueño. El panel permite revisar el historial y comparar los últimos registros. Es una solución al reto [Mood tracking app de Frontend Mentor](https://www.frontendmentor.io/challenges/mood-tracking-app-E2XeKhDF0B).

- [Ver la aplicación](https://mood-tracker-frontend-silk.vercel.app/)
- [Repositorio del backend](https://github.com/AndresAntelo21/mood-tracker-backend)
- [Documentación de la API](https://mood-tracker-backend-navy.vercel.app/api)

![Panel de Mood Tracker con el resumen del día y la gráfica](docs/screenshot.png)

*La captura usa datos de demostración; no contiene registros personales.*

## Funcionalidades

- Crear una cuenta, iniciar sesión y cerrar sesión.
- Personalizar el nombre y la imagen de perfil.
- Registrar un estado de ánimo diario, hasta tres emociones, una reflexión y el tiempo de sueño.
- Consultar la reflexión del día y una frase relacionada con el estado de ánimo.
- Explorar los once registros más recientes en la gráfica y ver los detalles de cada uno.
- Comparar el promedio de los últimos cinco registros con los cinco anteriores.
- Usar la interfaz en escritorio, tableta y móvil, con transiciones que respetan la preferencia de movimiento reducido.

## Tecnologías

- **Frontend:** React, Vite, Tailwind CSS, CSS y Motion para React.
- **Pruebas:** Vitest, React Testing Library y jsdom.
- **Backend:** NestJS, API REST y Swagger/OpenAPI, en un repositorio independiente.
- **Datos:** PostgreSQL en Supabase; SQLite para desarrollo local del backend.
- **Despliegue:** Vercel.

## Ejecutar localmente

Requisitos: Node.js y npm, más el [backend](https://github.com/AndresAntelo21/mood-tracker-backend) en ejecución.

1. Clona ambos repositorios y sigue las instrucciones del README del backend para instalarlo e iniciarlo en el puerto `3000`.
2. En la carpeta del frontend ejecuta:

   ```bash
   npm install
   npm run dev
   ```

3. Abre la dirección que muestra Vite. Para probar desde un teléfono en la misma red, abre la dirección **Network** que aparece en la terminal.

En desarrollo, Vite redirige `/backend` a `http://127.0.0.1:3000`. En producción se usa la URL del backend publicado. Puedes establecer `VITE_API_BASE_URL` antes de compilar si necesitas otra API; en ese caso, configura también el origen permitido en el backend.

```bash
npm test       # pruebas automatizadas
npm run build  # compilación de producción
```

## Organización

```text
src/
  components/          Componentes compartidos
  features/
    auth/              Inicio de sesión y registro
    dashboard/         Resumen, promedios y gráfica
    mood/              Formulario y reglas de seguimiento
    profile/           Configuración del perfil
  hooks/               Transiciones reutilizables
  lib/                 Cliente de API, fechas y rutas de recursos
  styles/              Estilos agrupados por área
  test/                Configuración de pruebas
```

## Decisiones y aprendizajes del desarrollo

- Separar los estados vacíos de los promedios reales evita presentar datos insuficientes como resultados concluyentes. Las pruebas cubren la comparación entre dos grupos de cinco registros.
- El formulario de ánimo necesita validar cada paso y aceptar valores válidos como el estado neutral (`0`); las pruebas recorren el flujo completo y el límite de tres emociones.
- La gráfica usa los datos del backend y permite seleccionar cada barra con un botón accesible. El estado del día se identifica por la fecha local del registro, en vez de asumir que el último elemento siempre corresponde a hoy.
- La conexión entre frontend y backend requiere configurar el origen CORS y distinguir la URL local de la publicada. Los datos y las credenciales permanecen en el backend y sus variables de entorno.
- Las transiciones se implementan con Motion y contemplan la preferencia del sistema de reducir movimiento. Este proyecto se desarrolló con ayuda de un asistente de código; la revisión y las pruebas siguen siendo parte importante del proceso.

## Mejoras futuras

- Añadir pruebas de extremo a extremo en integración continua para el frontend y el backend desplegados.
- Mejorar la gestión de sesiones y la recuperación de cuentas antes de considerar un uso de producción más amplio.
- Incorporar herramientas de accesibilidad automatizadas y pruebas con lectores de pantalla.

Los archivos originales del diseño del reto deben mantenerse fuera del repositorio conforme a las instrucciones de Frontend Mentor.
