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

`npm test` ejecuta las pruebas del mock. `npm run build` genera la compilación
de producción en `dist/`. Configura `VITE_API_URL` antes de compilar si la
versión publicada debe conectarse al backend.

| Carpeta | Dueño |
| --- | --- |
| src/modules/biblioteca, src/modules/ficha | Julio |
| src/modules/checklist, src/modules/tablero | Andrés |
| src/modules/reportes | Jordy |
| src/modules/admin | Ricardo |
| src/mocks | Julio y Andrés |


## Administración (M7)

Con VITE_API_URL apuntando a la API real, inicia sesión como admin y abre Administración.
Permite gestionar cuentas, crear familias y publicar fichas JSON/YAML. El modo mock conserva rol consultor.
El token vive en memoria y se elimina al cerrar sesión; recargar requiere ingresar nuevamente.
