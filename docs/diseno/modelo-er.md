# E07b · Modelo de datos (diagrama entidad-relación)

| Campo | Valor |
| --- | --- |
| ID | E07b |
| Versión | 0.1 |
| Elabora | Ricardo (DIS) |
| Revisa | Andrés |
| Aprueba | Equipo |
| Estado | Borrador |
| Fecha | AAAA-MM-DD |
| Base en la guía | Sección 4.6, Tabla 5 (se justifica cada ampliación) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |

---


```mermaid
erDiagram
  FAMILIA ||--o{ GRUPO_DOCUMENTO : agrupa
  FAMILIA ||--o{ NORMA : tiene
  GRUPO_DOCUMENTO ||--o{ NORMA : clasifica
  NORMA ||--o{ APARTADO : tiene
  NORMA }o--o{ NORMA : vinculada
  APARTADO ||--o{ ITEM : tiene
  ORGANIZACION ||--o{ EVALUACION : tiene
  NORMA ||--o{ EVALUACION : evaluada_en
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
| `Familia.activa` | RF-16, selector de familia |
