# Simulación de lectura de la biblioteca

Propuesta de Julio para revisar en Fase 0. Los JSON de `datos/` usan el
[esquema compartido](../../../contenido/schema/norma.schema.json). Son ejemplos
de desarrollo con comprobaciones académicas. El contenido final se carga en
[`contenido/normas/`](../../../contenido/normas/README.md).

| Ruta prevista | Función asíncrona | Respuesta simulada |
| --- | --- | --- |
| `GET /familias` | `listarFamilias()` | Lista con `id` numérico y `nombre` |
| `GET /familias/{id}/normas` | `listarNormas(idFamilia)` | Lista con código, código oficial, título, título resumido, grupo y edición. Lista vacía para un ID desconocido. |
| `GET /normas/{codigo}` | `obtenerNorma(codigo)` | Ficha completa con apartados e ítems. `null` si el código no existe. |

Desde la raíz del repositorio, con Node.js 22 o posterior:

```sh
node --input-type=module -e 'import { listarFamilias, listarNormas, obtenerNorma } from "./frontend/src/mocks/biblioteca.mjs"; const [familia] = await listarFamilias(); const [parte] = await listarNormas(familia.id); console.log(await obtenerNorma(parte.codigo));'
```

Ricardo debe confirmar los campos de búsqueda del índice, el tipo del ID,
los nombres de grupos y las respuestas HTTP (incluido el caso sin resultado).
Andrés y Julio deben acordar cómo abrir la lista M4 desde el código de la
ficha para verificar RNF-01. El OpenAPI de Fase 0 documentará esos acuerdos.
