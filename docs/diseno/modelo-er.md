# E07b · Modelo de datos (diagrama entidad-relación)

| Campo | Valor |
| --- | --- |
| ID | E07b |
| Versión | 0.2 |
| Elabora | Ricardo (DIS) |
| Revisa | Andrés |
| Aprueba | Equipo |
| Estado | Borrador |
| Fecha | 2026-12-05 |
| Base en la guía | Sección 4.6, Tabla 5 (se justifica cada ampliación) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-12-05 | Ricardo (DIS) | Atributos, integridad por familia, contenido versionado e historial; propuesta para revisión de Andrés |

---


```mermaid
erDiagram
  FAMILIA ||--o{ GRUPO_DOCUMENTO : agrupa
  FAMILIA ||--o{ NORMA : tiene
  GRUPO_DOCUMENTO ||--o{ NORMA : clasifica
  NORMA ||--|{ NORMA_VERSION : publica
  NORMA_VERSION ||--o{ APARTADO : tiene
  APARTADO ||--o{ ITEM : tiene
  ORGANIZACION ||--o{ EVALUACION : tiene
  NORMA_VERSION ||--o{ EVALUACION : evaluada_en
  USUARIO ||--o{ EVALUACION : realiza
  EVALUACION ||--o{ RESPUESTA : contiene
  ITEM ||--o{ RESPUESTA : responde
  RESPUESTA ||--o{ EVIDENCIA : tiene
```

## Ampliaciones a la Tabla 5 y justificación
| Cambio | Justificación |
| --- | --- |
| `GRUPO_DOCUMENTO` por familia | Los tipos de documento no quedan fijos en el código (extensibilidad) |
| `Norma.tipo_acceso` (gratuito, pago, institucional) | Sección 4.7 |
| Relación norma–norma | «Normas vinculadas» de M2 |
| `Respuesta.accion_mejora` | RF-12 (brechas con acción de mejora) |
| Familia activa en estado de interfaz | RF-16: selección individual, sin bandera global de BD |
| `NormaVersion` y ficha JSON inmutable | RF-14: editar contenido sin alterar evaluaciones anteriores |

## 1. Diccionario de datos propuesto

ID es entero positivo interno; FK es clave foránea. Código identifica contenido dentro de su ámbito.

| Entidad | Atributos | Restricciones |
| --- | --- | --- |
| Familia | id, nombre, descripcion | PK id; nombre único |
| GrupoDocumento | id, familia_id, nombre | FK familia; UNIQUE(familia_id, nombre) |
| Norma | id, familia_id, grupo_id, codigo | UNIQUE(familia_id, codigo); grupo de la misma familia |
| NormaVersion | id, norma_id, numero, creada_en, ficha_json | UNIQUE(norma_id, numero); contenido publicado inmutable |
| Apartado | id, norma_version_id, codigo, nombre, orden | UNIQUE(norma_version_id, codigo); orden positivo |
| Item | id, apartado_id, codigo, enunciado, producto_esperado, rol_responsable | Código único dentro de versión de norma, validado por servicio |
| Organizacion | id, nombre, numero_personas, perfil_objetivo | Tamaño positivo; perfil como dato extensible |
| Usuario | id, nombre, correo, password_hash, rol, habilitado | Correo normalizado único; admin/evaluador/consultor |
| Evaluacion | id, organizacion_id, norma_version_id, evaluador_id, fecha | FK organización/versión/usuario; fecha UTC y autor por servidor |
| Respuesta | id, evaluacion_id, item_id, valor, observacion, responsable, fecha, accion_mejora | UNIQUE(evaluacion_id, item_id); C/P/NC/NA o null |
| Evidencia | id, respuesta_id, tipo, ruta, descripcion | FK respuesta; archivo privado o enlace http/https |

## 2. Integridad e historial

- `ficha_json` conserva todos los campos del esquema v1.0: edición, títulos, propósito, introducción,
  audiencia, perfiles, contenido, vínculos, acceso, fuentes, verificación, tipo de lista y autoría.
  Apartados/ítems se materializan para referenciarlos desde respuestas, en la misma transacción.
- Crear evaluación fija la última versión publicada. Editar norma publica otra versión y conserva
  las evaluaciones previas y sus ítems. La API recibe norma_id; el servidor resuelve norma_version_id.
- Validar que cada respuesta pertenece a un ítem de la versión evaluada. Una FK simple no basta;
  verificar pertenencia dentro del servicio/transacción. Sin respuesta equivale a None para el cálculo.
- Rechazar borrado de contenido o usuarios con historial (409); retirar acceso deshabilitando usuario.
  No usar cascada para eliminar evaluaciones. Activar FK de SQLite en cada conexión.
- Porcentajes/estados se derivan con el motor de Andrés; no guardar un porcentaje mutable que pueda
  quedar desincronizado. Para promediar organización conservar exactitud, sin promediar valores truncados.
- Los vínculos `{codigo, relacion}` se guardan en la ficha versionada y resuelven dentro de la familia.
  Una referencia no cargada se presenta como texto; no hay búsqueda global ambigua por código.
- Resumen por organización: elegir última evaluación por norma (fecha e id) es propuesta pendiente
  del CL, CP-M5-07. C sin evidencia e indicador CP-M5-13 también requieren decisión adicional.

## 3. Revisión solicitada

Andrés confirma relaciones de evaluaciones, respuestas y evidencias, versionado y datos de resumen.
Julio confirma id interno en índice, códigos por familia y vínculos. Jordy confirma consumo desde M6.
Este diseño está en borrador; no acredita migraciones, persistencia probada ni cierre de AC-02.


## Control de carga inicial (2026-12-07)

Añadí CargaSemilla(archivo PK, huella SHA-256), registro técnico sin FK hacia contenido editable.
Si un archivo ya fue importado y no cambió, reiniciar no repone normas borradas ni revierte ediciones
hechas en M7. Si cambia el archivo de origen, se procesa de nuevo con la validación habitual.
Las bases existentes deben respaldarse antes de actualizar; el control se registra en la primera
carga con esta versión. La creación de tabla se realiza con create_all; no altera tablas anteriores.
