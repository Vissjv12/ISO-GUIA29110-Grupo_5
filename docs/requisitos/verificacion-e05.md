# Registro de verificación de E05

| Campo | Valor |
| --- | --- |
| ID | E05-V (registro de verificación de E05) |
| Versión | 0.3 |
| Prepara | Jordy (GP): lista y hallazgos previos, sin dictamen |
| Verifica | Andrés (QA) |
| Estado | Verificada con observaciones el 2026-12-07 (dictamen de la sección 5, firmado por Andrés); pendiente de validación en E06 |
| Fecha | 2026-12-07 |
| Documento verificado | `docs/requisitos/especificacion.md` (E05 v0.4) |
| Base en la guía | Tabla 7 (IS: especificación verificada y validada); plan T-A11 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | 2026-12-06 | Jordy | Lista por requisito, hallazgos previos y propuesta de criterios para RF-05 a RF-12 y RF-14 tomada de los casos CP-EVAL y CP-M5 |
| 0.2 | 2026-12-06 | Jordy | Criterios copiados a E05 v0.3; H-03, H-04 y H-06 resueltos |
| 0.3 | 2026-12-07 | Andrés | Resultado por requisito contra E05 v0.4; criterios de RF-05 a RF-12 y RF-14 confirmados con cuatro ajustes (sección 3); H-01 y H-05 resueltos; hallazgos H-08 a H-12 |
| 0.4 | 2026-12-07 | Jordy | H-12 resuelto (CP-BASE-18 pasa a RNF-06); el dictamen de Andrés no cambia |

---

## 1. Cómo usar este registro

La verificación la hace y la firma Andrés (QA). Jordy preparó este documento; la columna «Resultado», la sección 4
y el dictamen de la sección 5 se llenaron en la revisión del 2026-12-07.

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
«Resultado» es la revisión de Andrés del 2026-12-07 contra E05 v0.4. Verificar la especificación
es comprobar que cada criterio se puede probar, que no se contradice y que tiene fila en la matriz; no es
comprobar que el sistema ya lo cumple, eso lo dicen los casos de prueba y `docs/pruebas/trazabilidad.md`.

| ID | Responsable | V1 | V2 | V3 | Observación previa | Resultado (Andrés) |
| --- | --- | --- | --- | --- | --- | --- |
| RF-01 | Julio | Sí | Sí | Sí | — | Conforme |
| RF-02 | Julio | Sí | Sí | Sí | — | Conforme |
| RF-03 | Julio | Sí | Sí | Sí | — | Conforme |
| RF-04 | Julio | Sí | Sí | Sí | — | Conforme. La verificación de enlaces (URL, fecha, resultado) está pendiente de Julio, pero el criterio ya la exige |
| RF-05 | Andrés | Sí | Sí | Sí | Criterio propuesto en E05 v0.3 (ver §3) | Conforme. Cubierto por CP-EVAL-01 y CP-EVAL-02 |
| RF-06 | Andrés | Sí | Sí | Sí | Criterio propuesto en E05 v0.3 (ver §3) | Conforme tras el ajuste de v0.4: un ítem de otra norma da 422 y uno inexistente, 404 (H-08) |
| RF-07 | Andrés | Sí | Sí | Sí | Criterio propuesto en E05 v0.3 (ver §3) | Conforme |
| RF-08 | Andrés | Sí | Sí | Sí | Criterio propuesto en E05 v0.3 (ver §3) | Conforme tras el ajuste de v0.4: agrega la acción de mejora y las reglas de enlaces y archivos (H-10) |
| RF-09 | Andrés | Sí | Sí | Sí | Criterio propuesto en E05 v0.3 (ver §3) | Conforme tras el ajuste de v0.4: el porcentaje de la organización es el promedio de las normas, según el ADR 0002 §4 (H-09). La regla de la evaluación más reciente sigue pendiente del CL (H-07) |
| RF-10 | Andrés | Sí | Sí | Sí | Criterio propuesto en E05 v0.3 (ver §3) | Conforme. Las secciones del ADR 0002 que cita (§2, §3, §5 y §6) existen |
| RF-11 | Andrés | Sí | Sí | Sí | Criterio propuesto en E05 v0.3 (ver §3) | Conforme tras el ajuste de v0.4: «de la organización» en lugar de «global» (H-09) |
| RF-12 | Andrés | Sí | Sí | Sí | Criterio propuesto en E05 v0.3 (ver §3) | Conforme. El enunciado, el apartado y el responsable los completa la pantalla con los datos del resumen; la API de brechas trae solo código, valor y acción de mejora |
| RF-13 | Jordy | Sí | Sí | Sí | Título corregido en E05 v0.3 (H-03) | Conforme |
| RF-14 | Andrés | Sí | Sí | Sí | Criterio propuesto en E05 v0.3 (ver §3) | Conforme |
| RF-15 | Ricardo | Sí | Sí | Sí | — | Con observación: el título no menciona la importación de JSON o YAML que sí está en el criterio. El criterio reúne varios comportamientos; están repartidos en CP-SEG-01, CP-FAM-01 y CP-BASE-11 a 15. Lo decide Ricardo |
| RF-16 | Ricardo | Sí | Sí | Sí | — | Conforme |
| RNF-01 | Julio | Sí | Sí | Sí | — | Conforme. CP-M4-01 cuenta los clics como el criterio |
| RNF-02 | Ricardo | Sí | Sí | Sí | Criterio corto; CP-EVAL-12 ya está en la matriz (H-04) | Con observación: es verificable con CP-EVAL-12, que todavía no tiene prueba automática con ese ID |
| RNF-03 | Ricardo | Revisar | Sí | Sí | «Roles limitan edición» no dice cómo se comprueba; los casos CP-BASE-08 a 11 y CP-SEG-02 a 05 sí lo hacen | Con observación: Ricardo cita esos casos en el criterio o lo amplía |
| RNF-04 | Andrés | Sí | Sí | Sí | — | Conforme tras el ajuste de v0.4: incluye el tablero y la forma de medir (10 cargas, norma 29110-5-1-2). CP-RNF-04 sin ejecutar. «Equipo de laboratorio» no tiene datos: se anotan procesador y memoria al medir |
| RNF-05 | Todos | Sí | Sí | Sí | «Comentarios en módulos principales» no es medible y no hay caso. Ver H-05 | Conforme tras v0.4 (H-05): criterio medible y CP-RNF-05, sin ejecutar |
| RNF-06 | Ricardo / Jordy | Sí | Sí | Sí | Sin caso en la matriz. Ver H-05 | Conforme tras v0.4 (H-05): criterio medible y CP-RNF-06, sin ejecutar; depende del manual técnico |
| RNF-07 | Julio | Sí | Revisar | Sí | — | Con observación: «contraste legible» no tiene un umbral. Julio puede fijar uno, por ejemplo WCAG 2.1 AA (4,5:1 para texto normal) |

## 3. Criterios de RF-05 a RF-12 y RF-14

Cada criterio resume los casos que Andrés ya escribió en E09b (`docs/pruebas/casos.md`), así que no agrega
comportamiento nuevo. Andrés los confirmó el 2026-12-07 y quedaron en E05 v0.4. Cuatro tienen ajuste, marcado en negrita.

| ID | Criterio (E05 v0.4) | Casos de origen |
| --- | --- | --- |
| RF-05 | Un evaluador o administrador registra una organización con nombre, número de personas (mayor que 0) y perfil objetivo, y la ve en la lista con los mismos datos. Sin nombre o con 0 personas se rechaza (422) y no se crea nada. | CP-EVAL-01, CP-EVAL-02 |
| RF-06 | Al crear una evaluación de una organización y una norma, la lista muestra todos los ítems de esa norma organizados por proceso, actividad y tarea, en el orden de la ficha, todos sin responder, con 0 % y «No iniciado». **Un ítem de otra norma se rechaza (422) y uno que no existe, 404.** | CP-EVAL-03, CP-EVAL-10, CP-EVAL-14 |
| RF-07 | Cada ítem se marca como C, P, NC o NA, se cambia o se deja sin responder. Queda una sola respuesta por ítem con el último valor. Cualquier otro valor se rechaza (422) y conserva el anterior. El valor marcado persiste al recargar. | CP-EVAL-04 a CP-EVAL-06, CP-EVAL-13 |
| RF-08 | Cada respuesta registra responsable, fecha (por defecto la del día), observación **y acción de mejora**, y admite evidencias con descripción y archivo o enlace. **Un enlace debe ser http o https y un archivo no puede estar vacío ni pasar de 10 MiB.** Una evidencia sin descripción, **con un enlace o un archivo inválido** o de una respuesta inexistente se rechaza y no se guarda. | CP-EVAL-07 a CP-EVAL-09, CP-EVAL-16 |
| RF-09 | El porcentaje es (C + 0,5·P) / (T − NA) × 100, por norma, por apartado y por organización, según ADR 0002 §1 y §4. **El de una norma se calcula sobre todos sus ítems, no como promedio de apartados. El de la organización es el promedio simple de los porcentajes de sus normas evaluadas (ADR 0002 §4).** Si todo es NA, el porcentaje es nulo. | CP-CALC-01 a 03, CP-M5-01, CP-M5-02, CP-M5-06 a 08, CP-M5-14 |
| RF-10 | El estado se asigna sin intervención manual según la Tabla 4 y ADR 0002 §2, §3, §5 y §6 (truncado a un decimal; «No aplica» si todo es NA) y se actualiza al cambiar una respuesta. | CP-CALC-04 a 11, CP-M5-03, CP-M5-12 |
| RF-11 | El tablero muestra el porcentaje **de la organización** y por norma, el estado escrito (no solo el color), un gráfico de avance y la lista de brechas, con los mismos valores que el resumen de la API. | CP-M5-06, CP-M5-11 |
| RF-12 | La lista de brechas incluye solo los ítems P y NC, cada uno con enunciado, apartado, responsable y acción de mejora. Sin brechas, la lista queda vacía sin error. | CP-M5-04, CP-M5-05 |
| RF-14 | Cada evaluación se conserva con su fecha. Para una organización y una norma se listan sus evaluaciones de la más reciente a la más antigua, con su porcentaje y estado, y crear una nueva no cambia las anteriores. | CP-M5-09, CP-M5-10 |

## 4. Hallazgos

| ID | Hallazgo | Propuesta | Responsable | Estado |
| --- | --- | --- | --- | --- |
| H-01 | RF-05 a RF-12 y RF-14 no tienen criterio de aceptación. Bloquea V1 y, por lo tanto, la verificación y E06 | Incorporados como propuesta en E05 v0.3; falta la confirmación | Andrés | **Resuelto** en E05 v0.4 (sección 3) |
| H-02 | E05 §1 (Introducción) es solo el texto guía de la plantilla. Además, el encabezado de E05 conserva la fecha 2026-11-28 y el historial una fila 0.1 con «AAAA-MM-DD» | Redactarla en pocas líneas, citando E01 para el alcance; actualizar la fecha del encabezado | Julio | Abierto |
| H-03 | El título de RF-13 menciona la hoja de cálculo, que ADR 0003 dejó fuera | Resuelto en E05 v0.3: «Exportar el reporte de una evaluación a PDF con fecha y responsable» | Jordy | Resuelto |
| H-04 | RNF-02 no tiene caso en la matriz, aunque CP-EVAL-12 lo prueba | Resuelto: CP-EVAL-12 agregado en la fila RNF-02 | Jordy | Resuelto |
| H-05 | RNF-05 no es medible y RNF-05 y RNF-06 no tienen casos | RNF-05: «cada carpeta tiene README con instalación y cada módulo, un docstring o comentario inicial; CI en verde». RNF-06: un caso de instalación siguiendo el manual técnico en otro equipo | Andrés con Ricardo y Jordy | **Resuelto** en E05 v0.4, `casos.md` v0.5 (CP-RNF-05 y CP-RNF-06) y la matriz v0.4. Los dos casos siguen sin ejecutar |
| H-06 | E05 sigue en v0.2 del 2026-11-28, pero ya incluye los criterios de RF-13, RF-15 y RF-16, agregados después | Resuelto: v0.3 registrada en el historial | Jordy | Resuelto |
| H-07 | CP-M5-07 (evaluación más reciente) y CP-M5-13 (C sin evidencia) dependen de decisiones del CL que aún no se registran | Decidir en E06 o marcarlas fuera de alcance | Ricardo (CL) | Abierto. El código ya aplica la regla de la evaluación más reciente; `c_sin_evidencia` no está implementado |
| H-08 | RF-06 decía 404 para un ítem de otra norma; el contrato (`openapi.yaml`) y el código dan 422, y 404 solo para un ítem que no existe | Alinear E05 con el contrato | Andrés | **Resuelto** en E05 v0.4. Si el CL decide 404, se cambian E05, CP-EVAL-10 y el código |
| H-09 | RF-09 y RF-11 hablaban del porcentaje «global» calculado sobre todos los ítems; el ADR 0002 §4 descartó eso para la organización y fijó el promedio simple de las normas | Redactar el criterio como el ADR | Andrés | **Resuelto** en E05 v0.4 |
| H-10 | RF-08 no incluía la acción de mejora, que RF-12 muestra, ni las reglas de enlaces (http o https) y archivos (hasta 10 MiB) que el sistema aplica y que prueban CP-EVAL-09 y CP-EVAL-16 | Agregarlas al criterio | Andrés | **Resuelto** en E05 v0.4 |
| H-11 | La matriz cita CP-E2E-01 en RF-05 a RF-12 y RF-14, y ese caso no se ha ejecutado. Si el cambio AC-04 quita las pruebas E2E del plan, hay que decidir qué las reemplaza | Decidir con AC-04 si CP-E2E-01 a CP-E2E-03 se hacen a mano, con registro, o se retiran, y actualizar la matriz | Andrés | Abierto (tarea de E15) |
| H-12 | CP-BASE-18 cita RNF-05 (mantenibilidad), pero comprueba que el backend permita el origen del frontend (CORS) | Que Jordy lo pase al requisito que corresponda; RNF-05 queda con CP-RNF-05 | Jordy | **Resuelto** el 2026-12-07: CP-BASE-18 pasa a RNF-06 (portabilidad), porque comprueba la configuración de orígenes (`CORS_ORIGINS`) que necesita una instalación en otro equipo; `casos.md` v0.6 y la matriz v0.5 |

## 5. Dictamen (Andrés)

- [x] Cada requisito es verificable y tiene criterio de aceptación
- [x] Sin ambigüedades ni contradicciones
- [x] Cada requisito tiene fila en la matriz de trazabilidad

| Campo | Valor |
| --- | --- |
| Resultado | Verificada con observaciones |
| Hallazgos abiertos | H-02 (Julio: introducción de E05); H-07 (Ricardo, como CL: evaluación más reciente y `c_sin_evidencia`); H-11 (Andrés: qué reemplaza a CP-E2E-01 si AC-04 quita las pruebas E2E); H-12 (Jordy: CP-BASE-18 cita RNF-05). Observaciones por requisito: RF-15, RNF-02, RNF-03 y RNF-07 (sección 2). Los casos CP-RNF-04, CP-RNF-05 y CP-RNF-06 siguen sin ejecutar |
| Verificó | Andrés (QA) |
| Fecha | 2026-12-07 |
| Evidencia | Este registro y E05 v0.4, en el PR de la rama `docs/andres-verificacion-e05` (se anota el número al abrirlo) |

Esta verificación es de la especificación, no del sistema. Dice que los criterios se pueden probar, que no se contradicen
y que están en la matriz; no dice que el sistema ya los cumpla. Su validación con el cliente es E06 (Julio con Ricardo).
