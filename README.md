# Proyecto-de-Metodologias
Backend en Node.js + Express con MySQL y front básico en HTML/CSS para la plataforma de servicios.

## Requisitos
- Node.js 18+
- MySQL 8+

## Base de datos
1. Importa el esquema:
   - `db/schema.sql`
2. Ajusta las credenciales en `.env`.

## Configuración
1. Copia `.env.example` a `.env` y completa:
   - `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`
   - `JWT_SECRET`
   - `SMTP_*` para envío de correos
   - `INSTITUTION_DOMAINS` por ejemplo `@universidad.edu`
   - `BASE_URL` por ejemplo `http://localhost:3000`

## Instalación y ejecución
1. Instala dependencias: `npm install`
2. Inicia: `npm start`
3. Salud del servidor: `GET /health`

## Rutas principales
- Autenticación
  - `POST /auth/register` nombre, correo institucional, contrasena
  - `GET /auth/verify?token=...`
  - `POST /auth/login` devuelve `token` si la cuenta está verificada
- Proveedor (requiere `Authorization: Bearer <token>`)
  - `PUT /providers/me` biografia
  - `GET/POST/DELETE /providers/skills`
  - `GET/POST/DELETE /providers/portfolio`
- Servicios
  - `POST /services` título, descripción, categoría, precio
  - `POST /services/:id/publish` y `POST /services/:id/unpublish`
  - `GET /services` lista servicios publicados

## Frontend básico
- Carpeta `public/` con formularios:
  - `index.html`, `register.html`, `login.html`, `profile.html`, `service-form.html`

## Conexión MySQL
- Implementada con `mysql2/promise` en `src/db.js` y probada en `GET /health`.

## Notas
- Habilidades y portafolio se asocian al proveedor vinculado al usuario autenticado.
- El correo de verificación se envía al registrarse; la cuenta debe verificarse para iniciar sesión.
