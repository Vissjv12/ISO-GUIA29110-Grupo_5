# ADR 0001 · Stack tecnológico

- **Estado:** propuesto (aprobar en el acta de arranque) · **Autor:** Ricardo

## Decisión
React + Vite (frontend), FastAPI + SQLAlchemy (backend), SQLite (datos), Recharts (gráficos),
Pytest, Vitest y Playwright (pruebas), GitHub Actions (CI).

## Motivos
- La guía (§4.8) deja libre la tecnología y exige separar presentación, lógica y datos. React + Vite
  presenta la interfaz; FastAPI expone rutas y servicios; SQLAlchemy encapsula el acceso a SQLite.
- OpenAPI permite acordar respuestas y trabajar con mocks mientras se construye la persistencia.
- SQLite reduce la configuración para la demostración y la instalación en otro equipo. SQLAlchemy
  concentra el acceso a datos si más adelante se requiere cambiar de motor.
- Pytest permite comprobar cálculo y permisos; Vitest, componentes y transformaciones de interfaz;
  Playwright, recorridos de integración. Recharts cubre las visualizaciones de M5.
- GitHub Actions permitirá repetir las comprobaciones al integrar por PR. Actualmente no hay un
  workflow de CI ni una aplicación ejecutable; esta decisión no afirma que estén configurados.
- El conocimiento previo de estas herramientas por los integrantes está pendiente de confirmar en E00;
  no se usa como evidencia de esta propuesta.

## Consecuencias
Contrato OpenAPI obligatorio entre frontend y backend.

- Se mantienen frontend y backend como proyectos separados; el despliegue deberá configurar la URL
  de API, CORS y almacenamiento persistente para la BD y las evidencias.
- SQLite requiere valorar la concurrencia y la persistencia del alojamiento elegido. El entorno de
  despliegue y la política de respaldo se deciden con el GP antes de publicar el sistema.
- Las versiones y dependencias se fijarán al crear el esqueleto, mediante manifiestos y archivos de
  bloqueo. No se incorporan dependencias ni código como parte de este primer PR documental.

## Revisión pendiente
Propuesta ampliada por Ricardo (LT), con apoyo de Codex, el 2026-11-30. El equipo debe revisar y
registrar su decisión en E00 antes de cambiar el estado de este ADR a aceptado.
