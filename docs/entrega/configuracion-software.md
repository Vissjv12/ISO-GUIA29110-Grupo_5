# E16 · Configuración de software para entrega

| Campo | Valor |
| --- | --- |
| ID / versión | E16 / 1.0 |
| Elabora | Ricardo (LT) |
| Revisa | Jordy (GP) |
| Estado / fecha | **Aceptada · Entrega final `v1.0`** / 2026-12-09 |
| Base en la guía | Tabla 7 IS; Tabla 9, URL o instalador |

## Configuración entregada (`v1.0`)

| Elemento | Valor |
| --- | --- |
| Rama de entrega | `main` (sincronizada con `develop`) |
| Versión final / tag | **`v1.0`** (etiquetada sobre el commit final de `main` con todos los PDFs incluidos) |
| Modalidad | Instalador Docker (`compose.yaml`, `iniciar.bat`, `detener.bat`) + instancia web operativa en **Railway Free** (mismo `Dockerfile`, volumen `/data`) |
| Paquete de entrega | Repositorio Git etiquetado `v1.0` + 2.º respaldo `git bundle` verificado (`E13`) + PDFs completos en `docs/` |
| Dirección local / web | Local: `http://127.0.0.1:8080` · Demo nube: `https://aware-renewal-production-d8eb75fa.up.railway.app` (`/salud` verificado con HTTP 200 y 14 normas; cuenta docente entregada por el canal acordado) |
| Imagen / volumen | `iso-guia:local` / `iso-guia_datos` (local) y volumen persistente `/data` (Railway) |
| Cuenta de prueba | `docente@iso-guia.local` (rol `evaluador`), clave en `acceso-local.txt` (local) y credenciales entregadas por Moodle para la instancia pública, siempre fuera de Git |
| Secretos / datos | `.env` privado (local) y variables privadas de Railway; SQLite y evidencias en `/data` persistente |

## Componentes

Node 22 compila React/Vite/Recharts mediante `frontend/package-lock.json`. Python 3.12 ejecuta
FastAPI, SQLAlchemy/SQLite, bcrypt, PyJWT y ReportLab. Los rangos de dependencias del backend
están en `backend/requirements.txt`; no se declara una imagen inmutable de entrega final.
Los JSON de normas y el esquema v1.0 acompañan al código. No se incluyen los PDF licenciados de ISO.

## Alcance y estado final de entrega (`v1.0`)

M1–M7 están integrados en `main` (`v1.0`) con **las 14 de 14 fichas** de la familia ISO/IEC 29110 validadas contra el
esquema v1.0, revisión cruzada y comprobación final de enlaces (`T-J08`). Las tres solicitudes de cambio del ciclo están
cerradas (**SC-01**, **SC-02**, **SC-03**), el aviso visual **B1** (`CP-M5-13`) y la corrección de **RF-08**
(`CP-EVAL-19`) están integrados y verificados independientemente (PR #62, #64 y #65), el recorrido E2E manual
(`CP-E2E-01` a `03`, PR #69), el informe de pruebas **E15 v1.0** (`179` pruebas en verde y `96 %` de cobertura en
backend, PR #70) y la aceptación **E20 v1.0** (Aceptado con observaciones menores, opción B aprobada para `RNF-06`)
están integrados y cerrados. Las exportaciones finales en PDF (`D01`, `E17`, `E18`, `E19` y los 27 documentos de la
carpeta de evidencias) acompañan al repositorio en `v1.0`.

## Documentos y verificaciones

- [D01, informe técnico (PDF APA 7)](../informe/informe-tecnico.pdf) y [fuente Markdown](../informe/informe-tecnico.md).
- [E15, informe de pruebas v1.0](../pruebas/informe-pruebas.md) y [E20, acta de aceptación v1.0](../gestion/acta-aceptacion.md).
- [E17, manual de usuario PDF (Quarto, 109 págs.)](../manuales/05a-Manual-Usuario-E17.pdf) y [fuente](../manuales/usuario/index.qmd).
- [E18, manual técnico PDF](../manuales/manual-tecnico.pdf) y [fuente](../manuales/manual-tecnico.md).
- [E19, reporte PDF de SoftAndes S.A.S. (`29110-5-1-2`)](reporte-softandes-29110-5-1-2.pdf).
- [Carpeta de evidencias exportadas a PDF](../evidencias/pdf/) (27 archivos PDF) e [índice](../evidencias/README.md).
- [Decisión de modalidad](despliegue.md), [guía de alojamiento gratuito](hosting-gratuito.md), [resultado local del instalador](../pruebas/resultados/2026-12-08-instalador-ricardo.md) y [prueba RNF-06 y Railway](../pruebas/resultados/2026-12-09-rnf06-jordy.md).

## Notas de la revisión técnica de cierre (9-dic)

La URL pública `https://aware-renewal-production-d8eb75fa.up.railway.app` respondió HTTP 200 en `/`, `/familias` y
`/salud` con las 14 fichas publicadas y cero errores. Las limitaciones menores del plan gratuito de Railway (crédito
mensual limitado y arranque en frío tras inactividad) quedan mitigadas entregando también el instalador Docker local
verificado (`iniciar.bat`) y el 2.º respaldo `git bundle` (`E13`). La conciliación de `RNF-06` con `E15` quedó
resuelta mediante la aprobación de la opción B en `E15 §7.1` y registrada en `E20 v1.0`.
