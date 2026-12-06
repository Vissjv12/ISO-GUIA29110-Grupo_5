# E13 · Registro de respaldos del repositorio

| Campo | Valor |
| --- | --- |
| ID | E13 |
| Versión | 0.2 |
| Elabora | Jordy (GP) |
| Revisa | Ricardo (LT) |
| Aprueba | — |
| Estado | Borrador |
| Fecha | 2026-12-06 |
| Base en la guía | Tabla 7 (GP, LT: el repositorio del proyecto tiene respaldo periódico) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-12-06 | Jordy (GP) | Procedimiento con `git bundle` y primer respaldo registrado |

---

## Procedimiento

El respaldo es un *bundle* de Git: un solo archivo con la historia completa de todas las ramas, que se puede
clonar sin conexión a GitHub. Un zip del código no conserva la historia ni las ramas.

1. Actualizar las ramas remotas: `git fetch origin --prune`.
2. Crear el respaldo **fuera** de la carpeta del repositorio, para que nunca se suba a Git:

   ```powershell
   git bundle create ..\respaldos\ISO-GUIA29110-Grupo_5-AAAA-MM-DD.bundle --branches --remotes=origin --tags
   ```

   Solo se incluyen las ramas propias y las de `origin`. No se usa `--all`, porque incluiría referencias
   locales de revisión, como las de PR antiguos, que pueden contener material que no debe distribuirse.
3. Verificarlo y calcular su huella:

   ```powershell
   git bundle verify ..\respaldos\ISO-GUIA29110-Grupo_5-AAAA-MM-DD.bundle
   certutil -hashfile ..\respaldos\ISO-GUIA29110-Grupo_5-AAAA-MM-DD.bundle SHA256
   ```

4. Copiar el archivo al almacenamiento externo (USB o Google Drive) y registrar la fila.
5. Para restaurar: `git clone ISO-GUIA29110-Grupo_5-AAAA-MM-DD.bundle ISO-GUIA29110-Grupo_5`.

**Frecuencia:** al cerrar cada hito (H1 a H4) y antes de la entrega final.

## Registro

| Fecha | Contenido | Ubicación del respaldo | Ejecutó | Verificación |
| --- | --- | --- | --- | --- |
| 2026-12-06 13:53 | 26 ramas (`develop` en `cb2f83c`, `main` en `af27e00` y las ramas de trabajo); 1,6 MB | `ProyectoP2\respaldos\ISO-GUIA29110-Grupo_5-2026-12-06.bundle`, junto a la carpeta del repositorio. [PENDIENTE: copiar a USB o Google Drive y anotar la ubicación] | Jordy (GP) | `git bundle verify`: correcto. SHA256 `49e1fdeccfd679dedd5d27eac6867dddaebf31ced18d4be92ef3bc8faebc682a`. [PENDIENTE: comprobación de Ricardo (LT)] |
