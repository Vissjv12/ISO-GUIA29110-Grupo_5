# Cómo contribuir

## Ramas

| Rama | Uso |
| --- | --- |
| `main` | Versión entregable. Protegida: solo recibe merges desde `develop` en los hitos. |
| `develop` | Integración. Todo entra por PR. |
| `feature/<modulo>` | Código de un módulo. Ejemplos: `feature/m4-checklist`, `feature/m7-admin`. |
| `docs/<tema>` | Solo documentación. Ejemplos: `docs/plan-proyecto`, `docs/normas-julio`. |
| `change/SC-NN-<tema>` | Implementación de una solicitud de cambio aceptada. |

## Commits

Formato: `tipo(ámbito): descripción en minúsculas`

- Tipos: `feat`, `fix`, `test`, `docs`, `refactor`, `chore`.
- Ejemplos: `docs(gestion): enunciado del trabajo v0`, `test(m5): valores límite del cálculo`,
  `feat(m7): alta de familias`.
- Cada uno hace commit con **su propia cuenta**, tanto de código como de documentación.

## Pull requests

1. Un PR por tarea, enlazado a su issue (`Closes #NN`).
2. Revisa **otra persona** distinta al autor. Su aprobación es evidencia de verificación.
3. La CI debe pasar: linter y pruebas.
4. Debe estar completa la lista de documentación de la plantilla de PR (regla de oro del README).

## Definición de Hecho

Una tarea está terminada cuando cumple todo esto:

- Tiene código revisado.
- Sus pruebas automatizadas están en verde.
- Tiene su caso de prueba documentado.
- La matriz de trazabilidad está actualizada.
- La sección del manual o la documentación correspondiente está actualizada.

## Propiedad de archivos

- Cada integrante edita sus carpetas y sus archivos de normas (ver `equipo/` y `contenido/normas/README.md`).
- Para tocar un archivo ajeno, se abre un PR y su dueño lo revisa.
