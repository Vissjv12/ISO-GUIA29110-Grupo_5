# Preparación del despliegue · Ricardo

Fecha: 2026-12-07. Estado: paquete preparado; URL pública pendiente de cuenta/plataforma.

Preparé un Dockerfile con React/Vite compilado y FastAPI en un mismo origen. VITE_API_URL=/ activa
la API del mismo servidor, sin usar mocks. FRONTEND_DIST habilita la entrega de archivos estáticos;
las rutas API se registran antes y conservan sus permisos.

## Ejecución prevista

```sh
docker build -t iso-guia .
docker run --env-file .env.despliegue -p 8000:8000 -v iso-guia-datos:/data iso-guia
```

Crear .env.despliegue fuera de Git con JWT_SECRET estable (aleatorio y al menos 32 caracteres),
ADMIN_CORREO y ADMIN_PASSWORD exclusivos del administrador. El volumen /data conserva SQLite y
evidencias. No publicar la contraseña inicial predeterminada. Crear cuenta consultor/evaluador para
el docente desde Administración, según el alcance de su prueba, y comunicarla por el canal acordado.

La plataforma debe ejecutar contenedores y ofrecer almacenamiento persistente para /data y HTTPS.
No elegir un servicio con disco efímero como si garantizara RNF-02. PORT lo puede definir el proveedor.
No se ha contratado alojamiento ni creado cuenta remota. Falta confirmar la cuenta disponible con el equipo.

## Verificación para E16/RNF-06

Registrar URL, commit e imagen; comprobar /salud, login docente, catálogo, evaluación, PDF y acceso por rol.
Reiniciar conservando volumen y JWT_SECRET y confirmar evaluaciones/evidencias. Instalar en otro equipo
siguiendo el manual y registrar resultado. El Dockerfile no acredita estas comprobaciones como ejecutadas.


**Actualización 2026-12-07:** construí la imagen con Docker Desktop y comprobé su ejecución en localhost:8088: interfaz, login, catálogo de 12 fichas, evaluación y PDF.
Tras reiniciar el contenedor, la evaluación persistió y el mismo token siguió válido.
El contenedor local no equivale a una URL pública ni a la prueba RNF-06 en otro equipo.
La carga semilla usa huellas SHA-256 para conservar cambios de M7 al reiniciar con los mismos archivos.
