# E16 · Configuración de software para entrega

| Campo | Valor |
| --- | --- |
| ID / versión | E16 / 0.6 |
| Elabora | Ricardo (LT) |
| Revisa | Jordy (GP) |
| Estado / fecha | Consolidada para aceptación E20 / 2026-12-09 |
| Base en la guía | Tabla 7 IS; Tabla 9, URL o instalador |

## Configuración candidata

| Elemento | Valor |
| --- | --- |
| Rama de preparación | feature/ricardo-instalador-d7, sobre develop fdaa351 |
| Versión final / tag | Pendiente del cierre; no se declara v1.0 aún |
| Modalidad | Instalador Docker (`compose.yaml`, `iniciar.bat`, `detener.bat`) + instancia web de demostración en **Railway Free** (mismo `Dockerfile`, volumen `/data`) |
| Paquete candidato | `ISO-GUIA29110-instalador-candidato.zip`, generado con `git archive` de la rama de entrega |
| Commit base integrado | `develop` `6df56d4` (PR #1 a #65 integrados) |
| Dirección local / web | Local: `http://127.0.0.1:8080` · Demo nube: Railway Free (`https://aware-renewal-production-d8eb75fa.up.railway.app`, acceso docente remoto pendiente de confirmar en el registro de entrega) |
| Imagen / volumen | iso-guia:local / iso-guia_datos |
| Cuenta de prueba | docente@iso-guia.local, evaluador; clave aleatoria en acceso-local.txt, fuera de Git |
| Secretos / datos | .env privado; SQLite y evidencias en /data persistente |

## Componentes

Node 22 compila React/Vite/Recharts mediante `frontend/package-lock.json`. Python 3.12 ejecuta
FastAPI, SQLAlchemy/SQLite, bcrypt, PyJWT y ReportLab. Los rangos de dependencias del backend
están en `backend/requirements.txt`; no se declara una imagen inmutable de entrega final.
Los JSON de normas y el esquema v1.0 acompañan al código. No se incluyen los PDF licenciados de ISO.

## Alcance y problemas conocidos

M1–M7 están integrados en `develop` (`6df56d4`, PR #1 a #65) con **las 14 de 14 fichas** de la familia ISO/IEC 29110
validadas contra el esquema v1.0, revisión cruzada y comprobación final de enlaces (`T-J08`). Las tres solicitudes de
cambio del ciclo están cerradas (**SC-01**, **SC-02**, **SC-03**), el aviso visual **B1** (`CP-M5-13`) y la corrección
de **RF-08** (`CP-EVAL-19`) están integrados y verificados independientemente (PR #62, #64 y #65), los requisitos no
funcionales **RNF-04**, **RNF-05** y **RNF-06** cuentan con evidencia registrada y el reporte PDF definitivo **E19**
de SoftAndes S.A.S. sobre `29110-5-1-2` (72 ítems, `90,0 %`, `Casi conforme`) está generado en
[`docs/entrega/reporte-softandes-29110-5-1-2.pdf`](reporte-softandes-29110-5-1-2.pdf).
Se registran además como pendientes la comprobación del acceso docente remoto, el commit exacto de la instancia pública y las exportaciones PDF. Continúan pendientes la revisión e integración de **E15 v0.2** (Andrés, PR #70), la firma de aceptación **E20** (Ricardo CL)
y el etiquetado final `v1.0` en `main`.
Las horas individuales pendientes no se estiman ni se sustituyen por tiempos de ejecución automática.

## Documentos y verificaciones

- [E17, manual de usuario](../manuales/manual-usuario.md) y edición completa en Quarto (`docs/manuales/usuario/`).
- [E18, manual técnico fuente](../manuales/manual-tecnico.md) y [PDF revisado](../manuales/manual-tecnico.pdf).
- [E19, reporte PDF de SoftAndes S.A.S. (`29110-5-1-2`)](reporte-softandes-29110-5-1-2.pdf).
- [Decisión de modalidad](despliegue.md) y [guía de alojamiento gratuito](hosting-gratuito.md).
- [Resultado local del instalador (Ricardo)](../pruebas/resultados/2026-12-08-instalador-ricardo.md).
- [Prueba independiente RNF-06 en otro equipo y Railway (Jordy)](../pruebas/resultados/2026-12-09-rnf06-jordy.md).

Al entregar: fijar commit/tag y checksum del ZIP revisado, adjuntar prueba en otro equipo y facilitar
al docente sus credenciales por Moodle. La revisión local no firma la aceptación del producto.

## Revisión técnica de Ricardo (9-dic)

Comprobé la URL pública: `/salud` devolvió HTTP 200, 14 archivos publicados y cero errores;
`/familias` respondió 200 y la raíz entregó HTML. Esto acredita disponibilidad pública en el momento
probado, no una nueva prueba de login docente, reinicio remoto ni la identidad del commit desplegado.
El registro RNF-06 de Jordy está disponible en la rama de cierre y se cita como evidencia de su ejecución.
La demo se documenta sobre `feature/mejoras-usabilidad-ui` (`93e60bb`), que contiene cambios de interfaz
adicionales a develop; debe fijarse cuál será la versión de entrega y verificarla antes del tag.
El ZIP antiguo de `feature/ricardo-instalador-d7` no equivale al paquete final actualizado.

### Conciliación con E15 v0.2 (PR #70)

QA mantiene RNF-06 pendiente, mientras el registro de Jordy la declara aprobada por una persona distinta
al autor del instalador. E05 exige persona que no escribió código, otro equipo y solo el manual.
Antes de E20 debe aclararse la correspondencia del ejecutor y la evidencia con ese criterio, o repetirse
con una persona externa a la implementación. La disponibilidad HTTP de la demo no sustituye esa prueba.
