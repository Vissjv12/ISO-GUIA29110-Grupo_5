# Revisión de documentación del código · CP-RNF-05 (RNF-05) · 2026-12-09

Resultado de ejecutar CP-RNF-05 sobre `develop` en `8cb3ea0`: **cumple una vez integrado el ajuste de esta rama**. Antes del
ajuste faltaban comentarios iniciales en 3 archivos del frontend y había una observación sobre el README de `scripts/`. La
ejecutó Andrés (QA) con un script de lectura desechable fuera del repositorio. Es una revisión **mecánica**: comprueba que
existen el README, el docstring o el comentario inicial, no que su contenido sea bueno ni que los pasos funcionen (eso es RNF-06).

## README

| Archivo | Líneas | Explica instalación | Explica uso o ejecución | Observación |
| --- | --- | --- | --- | --- |
| `README.md` (raíz) | 191 | Sí | Sí | — |
| `backend/README.md` | 99 | Sí | Sí | — |
| `frontend/README.md` | 58 | Sí (`npm ci`, Node 22.12) | Sí (`npm run dev`, `npm test`, `npm run build`) | — |
| `scripts/README.md` | 7 | No: solo dice «Requiere `jsonschema`» | Sí (remite a la cabecera de cada script) | Lista `verificar_enlaces.py`, que **no existe** en ninguna rama del repositorio. Dueño: Julio |

## Docstring o comentario inicial de los módulos principales

| Carpeta | Archivos revisados | Sin comentario antes | Sin comentario después |
| --- | --- | --- | --- |
| `backend/app/api` y `backend/app/services` | 12 | 0 | 0 |
| `backend/app` (resto de módulos) | 4 | 0 | 0 |
| `frontend/src/modules/*` (sin pruebas) | 15 | 3 | 0 |

Los 3 archivos del frontend que no tenían ningún comentario eran `admin/Admin.jsx` (M7, Ricardo), `biblioteca/Biblioteca.jsx`
(M1 a M3, Julio) y `checklist/Evidencias.jsx` (M4, Andrés). En esta rama se agrega a cada uno un comentario inicial que dice
qué hace el módulo y a qué requisitos responde. **Los de Admin y Biblioteca son de otros dueños**: solo se agregó el
comentario, sin cambiar código, y quien revise el PR debe confirmar que describen bien su módulo.

El criterio de la revisión es que haya un comentario en las primeras 40 líneas del archivo; no se evaluó su calidad.

## Integración continua

Las 4 últimas ejecuciones de la CI sobre `develop` terminaron en verde (la más reciente, el 2026-12-09 a las 12:51 UTC,
tras fusionar el PR #58, tardó 2 min 9 s). La CI corre Pytest, la validación de las fichas contra el esquema v1.0 y las
pruebas y la compilación del frontend. **No incluye un linter**, que el plan (T-A09) preveía.

## Qué queda

- Julio: corregir `scripts/README.md` (el script que lista no existe) y agregar cómo instalar lo que necesitan los scripts.
- Decidir si el linter del backend se agrega o se retira de T-A09 (hoy el plan y la CI no coinciden).
- RNF-05 también pide «código versionado en GitHub»: se cumple (repositorio con commits de los cuatro integrantes).
