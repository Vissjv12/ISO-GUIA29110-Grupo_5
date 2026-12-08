# E16 · Configuración de software para entrega

| Campo | Valor |
| --- | --- |
| ID / versión | E16 / 0.2 |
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

M1–M7 están integrados en la base de esta candidata. El catálogo contiene 12 de las 14 fichas:
faltan las dos asignadas a Andrés. Las cuatro fichas de Ricardo requieren revisión cruzada de contenido.
SC-01 conserva pendiente el filtro a implementar/verificar por Andrés; Excel está diferido y SC-02
Google rechazada. E06, prueba RNF-06 en otro equipo, catálogo completo y aceptación E20 siguen pendientes.
Las horas individuales pendientes no se estiman ni se sustituyen por tiempos de ejecución automática.

## Documentos y verificaciones

- [E17, manual de usuario](../manuales/manual-usuario.md).
- [E18, manual técnico](../manuales/manual-tecnico.md).
- [Decisión de modalidad](despliegue.md).
- [Resultado local del instalador](../pruebas/resultados/2026-12-08-instalador-ricardo.md).

Al entregar: fijar commit/tag y checksum del ZIP revisado, adjuntar prueba en otro equipo y facilitar
al docente sus credenciales por Moodle. La revisión local no firma la aceptación del producto.
