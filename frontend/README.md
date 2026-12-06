# Frontend (React + Vite) — capa de presentación

## Ejecutar

Con Node.js 22.12 o posterior, desde esta carpeta:

```sh
npm ci
npm run dev
```

Sin `VITE_API_URL`, la app abre en modo demostración. Inicia sesión con
`demo@example.com` y `iso-demo`. El catálogo simula dos normas ISO/IEC 29110
y una segunda familia vacía. La sesión dura mientras la app permanece abierta.

Para usar el backend, define `VITE_API_URL` en `.env.local` con la URL base
(por ejemplo, `http://127.0.0.1:8000`), reinicia Vite y usa las credenciales
del backend. La API debe permitir el origen del frontend si se sirve aparte.
El cliente usa el contrato del [PR #35](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/35)
para `POST /auth/login` y las tres consultas de biblioteca.

`npm test` ejecuta las pruebas del mock y de la descarga del reporte (M6). `npm run build` genera la compilación
de producción en `dist/`. Configura `VITE_API_URL` antes de compilar si la
versión publicada debe conectarse al backend.

| Carpeta | Dueño |
| --- | --- |
| src/modules/biblioteca, src/modules/ficha | Julio |
| src/modules/checklist, src/modules/tablero | Andrés |
| src/modules/reportes | Jordy |
| src/modules/admin | Ricardo |
| src/mocks | Julio y Andrés |

## M6: botón del reporte PDF

`src/modules/reportes/BotonReporte.jsx` descarga el PDF de `GET /evaluaciones/{id}/reporte` con el token de la sesión.
Para usarlo en el tablero de M5:

```jsx
import { BotonReporte } from "../reportes/BotonReporte.jsx";

<BotonReporte sesion={sesion} evaluacionId={evaluacion.id} />
```

En modo demostración el botón queda deshabilitado, porque el PDF lo genera el backend.
La lógica sin React está en `descarga.mjs` y se prueba en `descarga.test.mjs` (CP-M6-06 y CP-M6-07).
