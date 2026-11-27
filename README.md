# K’áax — Web

Sitio corporativo de K’áax, empresa mexicana de innovación alimentaria.

## Stack

- React 19 + Vite 8
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- react-router-dom v7
- lucide-react
- `@fontsource-variable/fraunces` y `@fontsource-variable/manrope` (tipografía local)

## Scripts

```bash
npm run dev       # servidor de desarrollo
npm run build     # build de producción
npm run preview   # servir el build
npm run assets    # regenerar assets de marca y fotografías
```

## Arquitectura

- `src/App.jsx` — rutas (`/`, `/login`, `/cuenta`, 404) y layout raíz.
- `src/pages/` — páginas (`Home`, `Login`, `Account`, `NotFound`).
- `src/sections/` — secciones de la landing.
- `src/components/` — Header, Footer, Logo, Reveal, BackToTop, Instagram.
- `src/context/AuthContext.jsx` — sesión demo local (`localStorage` / `sessionStorage`).
- `src/data/site.js` — contenido, navegación, valores, planta, sostenibilidad.
- `src/styles.css` — design system (paleta, tipografía, botones, glass, reveal, marquee, formularios).

## Estado del proyecto

- Autenticación: demo local. No se verifican credenciales reales ni se envía información a un servidor.
- Formulario de contacto: API REST propia (`POST /api/contact`) con envío vía Nodemailer + Gmail (OAuth2).

## Backend (API de contacto)

El backend está en la carpeta `backend/`.

```bash
cd backend
npm install
cp .env.example .env
npm run dev   # servidor en http://localhost:8080
```

Variables de entorno (`backend/.env.example`):

- `PORT` — puerto del backend (por defecto 8080).
- `FRONTEND_URL` — origen permitido por CORS del frontend.
- `GMAIL_USER` — correo receptor (K’áax).
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, `GOOGLE_REDIRECT_URI` — credenciales OAuth2 de Google para Gmail.

Endpoints:

- `GET /api/health` — estado del servicio.
- `POST /api/contact` — valida y envía el mensaje + respuesta automática.

Flujo:

1. El frontend envía `POST /api/contact` con `{ name, email, subject, message }`.
2. El backend valida campos y correo.
3. Envía correo al receptor (`K’áax`) con `Reply-To` al visitante.
4. Envía respuesta automática de confirmación al visitante.
5. Devuelve JSON con el resultado.

Variables `VITE_API_URL` en el frontend para apuntar a otro backend.

## Producción

El archivo `public/_redirects` define el fallback de SPA para hosting tipo Netlify/Vercel.
