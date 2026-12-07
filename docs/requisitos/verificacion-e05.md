# Registro de verificación de E05

| Campo | Valor |
| --- | --- |
| ID | E05-V (registro de verificación de E05) |
| Versión | 0.2 |
| Prepara | Jordy (GP): lista y hallazgos previos, sin dictamen |
| Verifica | Andrés (QA) |
| Estado | Preparado; **verificación pendiente de Andrés** |
| Fecha | 2026-12-06 |
| Documento verificado | `docs/requisitos/especificacion.md` (E05 v0.2) |
| Base en la guía | Tabla 7 (IS: especificación verificada y validada); plan T-A11 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | 2026-12-06 | Jordy | Lista por requisito, hallazgos previos y propuesta de criterios para RF-05 a RF-12 y RF-14 tomada de los casos CP-EVAL y CP-M5 |
| 0.2 | 2026-12-06 | Jordy | Criterios copiados a E05 v0.3; H-03, H-04 y H-06 resueltos |

---

## 1. Cómo usar este registro

La verificación la hace y la firma Andrés (QA). Este documento solo la prepara: la columna «Resultado»
y el dictamen de la sección 5 quedan vacíos para él.

1. Confirmar o ajustar en E05 los criterios de RF-05 a RF-12 y RF-14. Ya están en E05 v0.3 como propuesta,
   tomada de sus propios casos de prueba (sección 3).
2. Revisar cada fila de la sección 2 con los tres criterios de E05 §7:
   **V1** verificable y con criterio de aceptación; **V2** sin ambigüedades ni contradicciones;
   **V3** con fila en la matriz de trazabilidad (`docs/pruebas/trazabilidad.md`).
3. Marcar «Resultado» con *Conforme* o *Con observación* y anotar la observación.
4. Resolver o aceptar los hallazgos de la sección 4.
5. Firmar el dictamen (sección 5), marcar las casillas de E05 §7 y avisar a Julio para preparar E06
   con Ricardo (CL).

## 2. Lista por requisito

«Observación previa» es lo que encontró Jordy al preparar la lista; no es un dictamen.

| ID | Responsable | V1 | V2 | V3 | Observación previa | Resultado (Andrés) |
| --- | --- | --- | --- | --- | --- | --- |
| RF-01 | Julio | Sí | Sí | Sí | — | |
| RF-02 | Julio | Sí | Sí | Sí | — | |
| RF-03 | Julio | Sí | Sí | Sí | — | |
| RF-04 | Julio | Sí | Sí | Sí | — | |
| RF-05 | Andrés | Propuesto | Revisar | Sí | Criterio propuesto en E05 v0.3 (ver §3); Andrés confirma o ajusta | |
| RF-06 | Andrés | Propuesto | Revisar | Sí | Criterio propuesto en E05 v0.3 (ver §3); Andrés confirma o ajusta | |
| RF-07 | Andrés | Propuesto | Revisar | Sí | Criterio propuesto en E05 v0.3 (ver §3); Andrés confirma o ajusta | |
| RF-08 | Andrés | Propuesto | Revisar | Sí | Criterio propuesto en E05 v0.3 (ver §3); Andrés confirma o ajusta | |
| RF-09 | Andrés | Propuesto | Revisar | Sí | Criterio propuesto en E05 v0.3 (ver §3); Andrés confirma o ajusta | |
| RF-10 | Andrés | Propuesto | Revisar | Sí | Criterio propuesto en E05 v0.3 (ver §3); Andrés confirma o ajusta | |
| RF-11 | Andrés | Propuesto | Revisar | Sí | Criterio propuesto en E05 v0.3 (ver §3); Andrés confirma o ajusta | |
| RF-12 | Andrés | Propuesto | Revisar | Sí | Criterio propuesto en E05 v0.3 (ver §3); Andrés confirma o ajusta | |
| RF-13 | Jordy | Sí | Sí | Sí | Título corregido en E05 v0.3 (H-03) | |
| RF-14 | Andrés | Propuesto | Revisar | Sí | Criterio propuesto en E05 v0.3 (ver §3); Andrés confirma o ajusta | |
| RF-15 | Ricardo | Sí | Sí | Sí | — | |
| RF-16 | Ricardo | Sí | Sí | Sí | — | |
| RNF-01 | Julio | Sí | Sí | Sí | — | |
| RNF-02 | Ricardo | Revisar | Sí | Sí | Criterio corto; CP-EVAL-12 ya está en la matriz (H-04) | |
| RNF-03 | Ricardo | Revisar | Sí | Sí | «Roles limitan edición» no dice cómo se comprueba; los casos CP-BASE-08 a 11 y CP-SEG-02 a 05 sí lo hacen | |
| RNF-04 | Andrés | Sí | Sí | Sí | — | |
| RNF-05 | Todos | **No** | Revisar | **No** | «Comentarios en módulos principales» no es medible y no hay caso. Ver H-05 | |
| RNF-06 | Ricardo / Jordy | Sí | Sí | **No** | Sin caso en la matriz. Ver H-05 | |
| RNF-07 | Julio | Sí | Sí | Sí | — | |

## 3. Propuesta de criterios para RF-05 a RF-12 y RF-14

Cada criterio resume los casos que Andrés ya escribió en E09b (`docs/pruebas/casos.md`), así que no agrega
comportamiento nuevo. Ya están copiados en E05 v0.3 como propuesta; Andrés los confirma o ajusta en E05.

| ID | Criterio propuesto | Casos de origen |
| --- | --- | --- |
| RF-05 | Un evaluador o administrador registra una organización con nombre, número de personas (mayor que 0) y perfil objetivo, y la ve en la lista con los mismos datos. Sin nombre o con 0 personas se rechaza (422) y no se crea nada. | CP-EVAL-01, CP-EVAL-02 |
| RF-06 | Al crear una evaluación de una organización y una norma, la lista muestra todos los ítems de esa norma organizados por proceso, actividad y tarea, en el orden de la ficha, todos sin responder, con 0 % y «No iniciado». Un ítem de otra norma se rechaza (404). | CP-EVAL-03, CP-EVAL-10, CP-EVAL-14 |
| RF-07 | Cada ítem se marca como C, P, NC o NA, se cambia o se deja sin responder. Queda una sola respuesta por ítem con el último valor. Cualquier otro valor se rechaza (422) y conserva el anterior. El valor marcado persiste al recargar. | CP-EVAL-04 a CP-EVAL-06, CP-EVAL-13 |
| RF-08 | Cada respuesta registra responsable, fecha (por defecto la del día) y observación, y admite evidencias con descripción y archivo o enlace. Una evidencia sin descripción o de una respuesta inexistente se rechaza y no se guarda. | CP-EVAL-07 a CP-EVAL-09 |
| RF-09 | El porcentaje es (C + 0,5·P) / (T − NA) × 100, por norma, por apartado y por organización, según ADR 0002 §1 y §4. El global se calcula sobre todos los ítems, no como promedio de apartados. Si todo es NA, el porcentaje es nulo. | CP-CALC-01 a 03, CP-M5-01, CP-M5-02, CP-M5-06 a 08 |
| RF-10 | El estado se asigna sin intervención manual según la Tabla 4 y ADR 0002 §2, §3, §5 y §6 (truncado a un decimal; «No aplica» si todo es NA) y se actualiza al cambiar una respuesta. | CP-CALC-04 a 11, CP-M5-03, CP-M5-12 |
| RF-11 | El tablero muestra el porcentaje global y por norma, el estado escrito (no solo el color), un gráfico de avance y la lista de brechas, con los mismos valores que el resumen de la API. | CP-M5-06, CP-M5-11 |
| RF-12 | La lista de brechas incluye solo los ítems P y NC, cada uno con enunciado, apartado, responsable y acción de mejora. Sin brechas, la lista queda vacía sin error. | CP-M5-04, CP-M5-05 |
| RF-14 | Cada evaluación se conserva con su fecha. Para una organización y una norma se listan sus evaluaciones de la más reciente a la más antigua, con su porcentaje y estado, y crear una nueva no cambia las anteriores. | CP-M5-09, CP-M5-10 |

## 4. Hallazgos previos

| ID | Hallazgo | Propuesta | Responsable |
| --- | --- | --- | --- |
| H-01 | RF-05 a RF-12 y RF-14 no tienen criterio de aceptación. Bloquea V1 y, por lo tanto, la verificación y E06 | Incorporados como propuesta en E05 v0.3; falta la confirmación | Andrés |
| H-02 | E05 §1 (Introducción) es solo el texto guía de la plantilla | Redactarla en pocas líneas, citando E01 para el alcance | Julio |
| H-03 | El título de RF-13 menciona la hoja de cálculo, que ADR 0003 dejó fuera | Resuelto en E05 v0.3: «Exportar el reporte de una evaluación a PDF con fecha y responsable» | Jordy |
| H-04 | RNF-02 no tiene caso en la matriz, aunque CP-EVAL-12 lo prueba | Resuelto: CP-EVAL-12 agregado en la fila RNF-02 | Jordy |
| H-05 | RNF-05 no es medible y RNF-05 y RNF-06 no tienen casos | RNF-05: «cada carpeta tiene README con instalación y cada módulo, un docstring o comentario inicial; CI en verde». RNF-06: un caso de instalación siguiendo el manual técnico en otro equipo | Andrés con Ricardo y Jordy |
| H-06 | E05 sigue en v0.2 del 2026-11-28, pero ya incluye los criterios de RF-13, RF-15 y RF-16, agregados después | Resuelto: v0.3 registrada en el historial | Jordy |
| H-07 | CP-M5-07 (evaluación más reciente) y CP-M5-13 (C sin evidencia) dependen de decisiones del CL que aún no se registran | Decidir en E06 o marcarlas fuera de alcance | Ricardo (CL) |

## 5. Dictamen (Andrés)

- [ ] Cada requisito es verificable y tiene criterio de aceptación
- [ ] Sin ambigüedades ni contradicciones
- [ ] Cada requisito tiene fila en la matriz de trazabilidad

| Campo | Valor |
| --- | --- |
| Resultado | [Verificada / Verificada con observaciones / No verificada] |
| Hallazgos abiertos | |
| Verificó | Andrés (QA) |
| Fecha | |
| Evidencia | PR o commit en que se registra |
