# ADR 0001 · Stack tecnológico

- **Estado:** implementado; revisión técnica LT del 2026-12-09, conformidad final del equipo pendiente · **Autor:** Ricardo

## Decisión
React + Vite (frontend), FastAPI + SQLAlchemy (backend), SQLite (datos), Recharts (gráficos),
Pytest y node --test (pruebas), GitHub Actions (CI).

## Motivos
- La guía (§4.8) deja libre la tecnología y exige separar presentación, lógica y datos. React + Vite
  presenta la interfaz; FastAPI expone rutas y servicios; SQLAlchemy encapsula el acceso a SQLite.
- OpenAPI permite acordar respuestas y trabajar con mocks mientras se construye la persistencia.
- SQLite reduce la configuración para la demostración y la instalación en otro equipo. SQLAlchemy
  concentra el acceso a datos si más adelante se requiere cambiar de motor.
- Pytest comprueba cálculo y permisos; node --test comprueba transformaciones y clientes de interfaz.
  Las pruebas no cubren automáticamente todos los componentes React. Los recorridos de sistema se
  documentan como pruebas de navegador; el plan inicial Vitest/Playwright se ajustó durante el proyecto
  y el cierre documental de AC-04 se prepara en #69. Recharts cubre las visualizaciones de M5.
- GitHub Actions ejecuta Pytest, esquema de fichas, pruebas Node y build Vite en cada PR y push a
  develop/main; implementación en .github/workflows/ci.yml.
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

## Revisión de cierre
Propuesta original del 2026-11-30; correspondencia con la implementación revisada por Ricardo (LT),
con apoyo de Codex, el 2026-12-09. Se actualizan las herramientas realmente utilizadas sin atribuir
aprobación retroactiva. La conformidad del equipo y los cambios del plan se registran en E00/E02/E09a.
