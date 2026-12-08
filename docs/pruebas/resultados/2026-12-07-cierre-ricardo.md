# Avance y comprobación · Ricardo, 2026-12-07

## Trabajo que realicé

- Preparé las cuatro fichas 5-1-3, 5-1-4, 5-6-1 y 5-6-2, cada una con seis comprobaciones académicas,
  referencias y consulta del catálogo ISO. El contenido local pasa de 8 a 12 fichas; faltan las dos de Andrés.
- Verifiqué precios/acceso: software Intermedio/Avanzado de pago; sistemas Entrada/Básico gratuitos.
  Conservo ediciones de Tabla 6 y explico revisiones futuras anunciadas. No afirmo lectura integral de
  las normas ni cobertura exhaustiva de tareas; solicito revisión cruzada de los ítems y capturas manuales.
- Implementé edición/eliminación de familias y contenido. Borrado sobre norma evaluada se rechaza con 409;
  edición publica versiones y conserva las evaluadas. Retirar ítems/apartados valida mínimo de cinco ítems.
- Incorporé figuras SVG/PNG 1 y 2 y revisión de §§4–6 del informe, sin atribuir un despliegue no realizado.
- Registré mis decisiones expresas del #39 y SC-01/SC-02 en decisiones-cl-2026-12-07.md y documentos de cambios.
- Preparé Dockerfile para FastAPI y frontend en el mismo origen con almacenamiento persistente.

## Evidencia

OpenAPI y conversión de las cuatro fichas comprobados. El conversor valida las 12 fichas existentes.
La suite final del backend dio 133 pruebas aprobadas, incluido el caso de frontend estático. Frontend: 33 pruebas pasan y Vite compila con VITE_API_URL=/.

En Edge, con API real, build de producción y BD temporal, comprobé login y creación/edición/eliminación
 de una familia. Captura: 2026-12-07-m7-contenido.png. No aparecieron errores JavaScript.
No equivale a instalar en otro equipo ni a ejecutar todos los casos de aceptación del proyecto.

Para probar usé Python 3.12 y SQLAlchemy 2.0.44 en modo Python puro, dentro del rango declarado. La
extensión binaria de la instalación temporal previa fue bloqueada por Windows. No cambié los requisitos
del proyecto. Abrí la comprobación Docker después de que Ricardo inició Docker Desktop: imagen construida correctamente. Contenedor local comprobado en localhost:8088: HTML, login, doce fichas, evaluación, PDF y persistencia tras reinicio. URL pública pendiente.

## Trabajo que requiere coordinación

- Andrés: revisar borrado/versionado y fichas, incorporar decisión de última evaluación y confirmar E05
  tras ajustes de Julio en PR #44; implementar filtro aceptado SC-01 y verificarlo por otra persona.
- Julio: revisar mis cuatro fichas con Jordy, repetir catálogo al llegar a 14 y confirmar E06 hoy desde
  las 20:00 Ecuador. La sesión y la firma siguen pendientes; no fabrico asistencia ni aceptación de E05.
- Jordy: integrar PR, revisar figuras y ayudar a seleccionar alojamiento con volumen persistente y HTTPS.
- Mis horas desde el 02-dic siguen pendientes de reconstrucción real; no sumé estimaciones del plan.

No publiqué URL pública ni contraté alojamiento sin una cuenta/plataforma disponible. E00/E02/ADR 0001/0003
no se dan por aprobados colectivamente. El indicador c_sin_evidencia sigue pendiente de una decisión adicional.


Corregí además la carga semilla para que un reinicio con los mismos JSON no revierta ediciones ni reponga
borrados administrativos; CargaSemilla conserva la huella importada. Agregué una prueba de regresión
de borrado y reinicio y documenté la tabla técnica en E07b.


**Comprobación Docker final:** ejecuté también la suite dentro del contenedor Linux: 133 pruebas
aprobadas (133 locales y 133 en Docker, misma suite, no se suman como casos distintos). Frontend: 33
aprobadas. Imagen iso-guia-ricardo:revision; contenedor iso-guia-ricardo-prueba con volumen separado y
puerto ligado solo a 127.0.0.1:8088. Lo dejé disponible para la comprobación local de Ricardo.
