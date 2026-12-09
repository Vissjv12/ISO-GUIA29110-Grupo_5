# E16 · Configuración de software para entrega

| Campo | Valor |
| --- | --- |
| ID / versión | E16 / 0.3 |
| Elabora | Ricardo (LT) |
| Revisa | Jordy (GP) |
| Estado / fecha | Preparado para revisión; no aceptado aún / 2026-12-08 |
| Base en la guía | Tabla 7 IS; Tabla 9, URL o instalador |

## Configuración candidata

| Elemento | Valor |
| --- | --- |
| Rama de preparación | feature/ricardo-instalador-d7, sobre develop fdaa351 |
| Versión final / tag | Pendiente del cierre; no se declara v1.0 aún |
| Modalidad | Instalador Docker: compose.yaml, iniciar.bat, detener.bat |
| Paquete candidato | ISO-GUIA29110-instalador-candidato.zip, generado con git archive de esta rama |
| Commit de entrega final | Pendiente de fijar tras revisión y consolidación del catálogo |
| Dirección local | http://127.0.0.1:8080; sin URL pública |
| Imagen / volumen | iso-guia:local / iso-guia_datos |
| Cuenta de prueba | docente@iso-guia.local, evaluador; clave aleatoria en acceso-local.txt, fuera de Git |
| Secretos / datos | .env privado; SQLite y evidencias en /data persistente |

## Componentes

Node 22 compila React/Vite/Recharts mediante `frontend/package-lock.json`. Python 3.12 ejecuta
FastAPI, SQLAlchemy/SQLite, bcrypt, PyJWT y ReportLab. Los rangos de dependencias del backend
están en `backend/requirements.txt`; no se declara una imagen inmutable de entrega final.
Los JSON de normas y el esquema v1.0 acompañan al código. No se incluyen los PDF licenciados de ISO.

## Alcance y problemas conocidos

M1–M7 están integrados en la base de esta candidata (`develop` `c1f88ca`) con **las 14 de 14 fichas** de la
familia ISO/IEC 29110 validadas contra el esquema v1.0 y con revisión cruzada registrada. SC-01 (filtro de brechas)
quedó implementada, verificada independientemente y cerrada (PR #54); Excel está diferido y SC-02 (Google) rechazada.
E05 v0.5 quedó validada con observaciones por el CL en E06 (PR #57). Continúan pendientes el cierre de SC-03 y B1,
el informe E15, el reporte E19 definitivo, la prueba independiente RNF-06 en otro equipo (y/o URL pública en Railway
Free según `hosting-gratuito.md`) y la aceptación final E20.
Las horas individuales pendientes no se estiman ni se sustituyen por tiempos de ejecución automática.

## Documentos y verificaciones

- [E17, manual de usuario](../manuales/manual-usuario.md).
- [E18, manual técnico](../manuales/manual-tecnico.md).
- [Decisión de modalidad](despliegue.md).
- [Resultado local del instalador](../pruebas/resultados/2026-12-08-instalador-ricardo.md).

Al entregar: fijar commit/tag y checksum del ZIP revisado, adjuntar prueba en otro equipo y facilitar
al docente sus credenciales por Moodle. La revisión local no firma la aceptación del producto.
