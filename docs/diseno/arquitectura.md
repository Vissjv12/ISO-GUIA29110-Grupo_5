# E07a · Diseño de software: arquitectura y diseño detallado

| Campo | Valor |
| --- | --- |
| ID | E07a |
| Versión | 0.1 |
| Elabora | Ricardo (LT + DIS) |
| Revisa | Andrés |
| Aprueba | Equipo |
| Estado | Borrador |
| Fecha | AAAA-MM-DD |
| Base en la guía | Tabla 7 (IS: diseño de arquitectura y detallado trazable); sección 4.8 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |

---


## 1. Vista general (3 capas)
| Capa | Tecnología | Contenido |
| --- | --- | --- |
| Presentación | React + Vite, Recharts | `frontend/src/modules/*` |
| Lógica de negocio | FastAPI (servicios) | `backend/app/services/*`, `backend/app/api/*` |
| Datos | SQLAlchemy + SQLite | `backend/app/models`, `backend/app/repositories`, `contenido/` |

## 2. Componentes por módulo
| Módulo | Frontend | Backend | Dueño | Requisitos |
| --- | --- | --- | --- | --- |
| M1–M3 | biblioteca, ficha | contenido.py | Julio | RF-01–RF-04 |
| M4–M5 | checklist, tablero | cumplimiento.py, evaluaciones.py | Andrés | RF-05–RF-12, RF-14 |
| M6 | reportes | reportes.py | Jordy | RF-13 |
| M7 + familias | admin | admin/, auth/ | Ricardo | RF-15, RF-16 |

## 3. Diseño detallado
*(Cada dueño documenta aquí sus clases/servicios principales y sus rutas; contrato en `docs/api/openapi.yaml`.)*

## 4. Seguridad
Hash de contraseñas (bcrypt), JWT, control de acceso por rol en cada ruta de `/admin`.

## 5. Despliegue
Entorno, URL, variables de entorno.

## 6. Extensibilidad
La familia es la raíz del modelo; ningún componente referencia «29110» en el código.
