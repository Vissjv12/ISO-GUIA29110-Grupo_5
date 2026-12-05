# E07a · Diseño de software: arquitectura y diseño detallado

| Campo | Valor |
| --- | --- |
| ID | E07a |
| Versión | 0.2 |
| Elabora | Ricardo (LT + DIS) |
| Revisa | Andrés |
| Aprueba | Equipo |
| Estado | Borrador |
| Fecha | 2026-12-05 |
| Base en la guía | Tabla 7 (IS: diseño de arquitectura y detallado trazable); sección 4.8 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-12-05 | Ricardo (LT/DIS) | Contrato API, flujos, seguridad y persistencia; revisión de Andrés pendiente |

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
Contrato propuesto v0.2.0 en `docs/api/openapi.yaml`. No representa backend implementado.

```mermaid
flowchart LR
  UI[React: módulos del equipo] --> API[FastAPI: validación y permisos]
  API --> S[Servicios de contenido, evaluaciones, cálculo y reportes]
  S --> R[Repositorios SQLAlchemy]
  R --> DB[(SQLite y evidencias privadas)]
```

- React no consulta SQLite ni calcula cumplimiento. Rutas delegan negocio en servicios; repositorios
  concentran consultas y transacciones. El cálculo de Andrés permanece puro e independiente de FastAPI.
- Biblioteca: familiaActivaId vive en el contenedor React; cambiarlo limpia ficha/filtros y descarta
  respuestas tardías. GET /familias/{id}/normas entrega id interno más los seis campos acordados;
  GET /familias/{id}/normas/{codigo} sustituye la consulta global. Julio adapta mock y consumidores.
- Evaluación: servidor fija versión de norma, fecha y evaluador autenticado. Respuestas se guardan
  atómicamente; ítem ajeno a la versión se rechaza. null representa ausencia de marca, sin fabricar NC.
- Resumen: recuperar todos los ítems de la versión y completar respuestas ausentes con None; aplicar
  motor de Andrés y construir ResumenEvaluacion. Compatible con fixture M6; agrega id internos y conteos.
- Reporte: consumir el mismo resumen, sin recalcular; generar PDF en memoria con Content-Disposition.
  null se muestra «—», estado «No aplica», según aprobación CL 2026-12-05; Jordy adapta su celda actual.
- Importación: JSON/YAML se convierte al mismo objeto v1.0; validar contenido/duplicados antes de commit.
  Publicar versión nueva protege historial. CRUD completo M7 se detallará con su implementación.
- Última evaluación por norma y C sin evidencia son propuestas adicionales de QA pendientes del CL.

## 4. Seguridad
Hash de contraseñas (bcrypt), JWT, control de acceso por rol en cada ruta de `/admin`.

| Operación | Sin sesión | Consultor | Evaluador | Admin |
| --- | --- | --- | --- | --- |
| Biblioteca/ficha | Permitida | Permitida | Permitida | Permitida |
| Resumen/historial/reporte | 401 | Permitida | Permitida | Permitida |
| Escribir organizaciones/evaluaciones/respuestas/evidencias | 401 | 403 | Permitida | Permitida |
| Administración/importación | 401 | 403 | 403 | Permitida |

Coincide con CP-EVAL-11 y CP-E2E-03: ocultar controles en UI y verificar rol también en backend.
No aceptar rol/evaluador del cliente para elevar permisos. JWT con expiración y secreto externo al repo.
Errores `{detail: texto}` sin secretos ni SQL; normalizar el 422 nativo de FastAPI.
CP-EVAL-12 requiere conservar BD/archivos al reiniciar. Archivos privados, nombres generados, sin ejecución
ni traversal; límite propuesto 10 MiB y ruta multipart separados de enlaces JSON, pendientes de Andrés.

## 5. Despliegue
Orden: revisar ER/contrato; crear base FastAPI/modelos/repositorios/carga; auth; conectar módulos del equipo;
frontend y pruebas de integración. Variables previstas: DATABASE_URL, JWT_SECRET, TOKEN_EXPIRE_MINUTES,
EVIDENCE_DIR, CORS_ORIGINS. Alojamiento pendiente: HTTPS y volumen persistente SQLite/evidencias.
Registrar URL y usuario docente cuando existan. RNF-06 requiere instalación comprobada en otro equipo.

## 6. Extensibilidad
La familia es la raíz del modelo; ningún componente referencia «29110» en el código.

Los grupos, fichas y perfiles son datos. La carga v1.0 conserva fuentes y acceso. La selección de familia
es individual; las evaluaciones conservan su contexto al cambiar de familia.

## 7. Pendientes de revisión

Andrés: contratos M4/M5 e integridad ER. Julio: índice, ficha y familia activa. Jordy: resumen y M6.
ADR 0001 requiere aceptación colectiva; E05/E06 no se validan por entregar este diseño.
