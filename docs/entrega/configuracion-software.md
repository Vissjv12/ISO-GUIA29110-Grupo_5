# E16 · Configuración de software para entrega

| Campo | Valor |
| --- | --- |
| ID / versión | E16 / 0.4 |
| Elabora | Ricardo (LT) |
| Revisa | Jordy (GP) |
| Estado / fecha | Preparado para revisión final; no aceptado aún / 2026-12-09 |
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

M1–M7 están integrados en `develop` (`8cb3ea0`) con **las 14 de 14 fichas** de la familia ISO/IEC 29110 validadas
contra el esquema v1.0 y con revisión cruzada registrada. Las tres solicitudes de cambio del ciclo están cerradas:
**SC-01** (filtro de brechas, PR #54; Excel diferido), **SC-02** (Google, rechazada) y **SC-03** (acceso directo
desde la ficha para RNF-01 y coherencia visual, PR #58). E05 v0.5 quedó validada con observaciones en **E06 v0.6**
(PR #57 y #59) y el reporte PDF definitivo **E19** de SoftAndes S.A.S. sobre `29110-5-1-2` (72 ítems, `90,0 %`,
`Casi conforme`) está generado en [`docs/entrega/reporte-softandes-29110-5-1-2.pdf`](reporte-softandes-29110-5-1-2.pdf).
Continúan pendientes el aviso visual `B1` (`CP-M5-13`), el informe de pruebas **E15**, la prueba independiente
**RNF-06** en otro equipo y la aceptación final **E20**. Si se publica una instancia de demostración,
registrar su URL y el acceso docente como parte de la modalidad de entrega.
Las horas individuales pendientes no se estiman ni se sustituyen por tiempos de ejecución automática.

## Documentos y verificaciones

- [E17, manual de usuario](../manuales/manual-usuario.md) y edición completa en Quarto (`docs/manuales/usuario/`).
- [E18, manual técnico](../manuales/manual-tecnico.md).
- [E19, reporte PDF de SoftAndes S.A.S. (`29110-5-1-2`)](reporte-softandes-29110-5-1-2.pdf).
- [Decisión de modalidad](despliegue.md) y [guía de alojamiento gratuito](hosting-gratuito.md).
- [Resultado local del instalador](../pruebas/resultados/2026-12-08-instalador-ricardo.md).

Al entregar: fijar commit/tag y checksum del ZIP revisado, adjuntar prueba en otro equipo y facilitar
al docente sus credenciales por Moodle. La revisión local no firma la aceptación del producto.
