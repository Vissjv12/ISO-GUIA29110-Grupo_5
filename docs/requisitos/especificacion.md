# E05 · Especificación de requisitos de software

| Campo | Valor |
| --- | --- |
| ID | E05 |
| Versión | 0.1 |
| Elabora | Julio (AN) |
| Revisa | Cada dueño redacta los RF de su módulo; Andrés verifica |
| Aprueba | Ricardo (CL) valida en E06 |
| Estado | Borrador |
| Fecha | AAAA-MM-DD |
| Base en la guía | Tabla 7 (IS: especificación verificada y validada); Tablas 2 y 3; Tabla 8 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |

---


## 1. Introducción
Propósito, alcance (ver E01), definiciones (VSE, perfil, ítem, evidencia, brecha) y referencias.

## 2. Usuarios y roles del sistema
| Rol | Puede |
| --- | --- |
| Administrador | Gestionar familias, normas, apartados, ítems y usuarios |
| Evaluador | Registrar organizaciones, evaluar, adjuntar evidencias, exportar |
| Consultor | Consultar biblioteca, fichas, tableros y reportes |

## 3. Requisitos funcionales
*(Cada dueño completa el criterio de aceptación de sus RF por PR.)*

| ID | Requisito | Prioridad | Módulo | Responsable | Criterio de aceptación |
| --- | --- | --- | --- | --- | --- |
| RF-01 | Listar las partes de ISO/IEC 29110 agrupadas por tipo de documento | Alta | M1 | Julio | |
| RF-02 | Mostrar en cada parte una introducción propia con sus fuentes | Alta | M2 | Julio (+ autores) | |
| RF-03 | Mapa gráfico de la familia con navegación a cada ficha | Media | M1 | Julio | |
| RF-04 | Botón de descarga o consulta del documento oficial con tipo de acceso | Alta | M3 | Julio | |
| RF-05 | Registrar organizaciones o proyectos (nombre, tamaño, perfil objetivo) | Alta | M4 | Andrés | |
| RF-06 | Lista de verificación por parte, organizada por proceso, actividad y tarea | Alta | M4 | Andrés | |
| RF-07 | Marcar cada ítem como C, P, NC o NA | Alta | M4 | Andrés | |
| RF-08 | Adjuntar evidencias por ítem y registrar observación, responsable y fecha | Media | M4 | Andrés | |
| RF-09 | Calcular el % de cumplimiento por norma, proceso y organización | Alta | M5 | Andrés | |
| RF-10 | Asignar el estado de aplicación según la Tabla 4 y el ADR 0002 | Alta | M5 | Andrés | |
| RF-11 | Tablero con indicadores y gráficos de avance | Alta | M5 | Andrés | |
| RF-12 | Listar brechas (NC y P) con su acción de mejora | Media | M5 | Andrés | |
| RF-13 | Exportar reportes a PDF u hoja de cálculo con fecha y responsable | Media | M6 | Jordy | Desde el tablero de una evaluación, un usuario autenticado descarga un PDF con: organización, norma, fecha de la evaluación y del reporte, responsable, porcentaje y estado iguales a los que muestra M5, ítems con su respuesta y brechas con su acción de mejora. Una evaluación sin respuestas genera el reporte con 0 % y «No iniciado». Una evaluación inexistente devuelve 404 y sin sesión, 401. La hoja de cálculo no se incluye en esta versión (E02 v0.2; ADR 0003). |
| RF-14 | Guardar el historial de evaluaciones para comparar en el tiempo | Media | M5 | Andrés | |
| RF-15 | Administrar familias, normas, apartados, ítems y usuarios por rol | Media | M7 | Ricardo | Un administrador autenticado crea, consulta, modifica y elimina familias, grupos, normas, apartados, ítems y usuarios; importa contenido JSON/YAML validado contra el esquema acordado. Un archivo inválido no deja una carga parcial y muestra el error. Las relaciones pertenecen a la misma familia; eliminar contenido referenciado por evaluaciones se rechaza para conservar el historial. Un evaluador o consultor recibe 403 al intentar administrar; una petición sin autenticación recibe 401. El control se verifica también por petición directa a la API. |
| RF-16 | Seleccionar y cambiar la familia de normas activa (confirmado por el docente) | Alta | M1/M7 | Ricardo | Con dos familias registradas, seleccionar una actualiza índice, buscador y mapa para mostrar solo sus normas; al abrir una ficha corresponde a esa familia. Cambiar de familia limpia la ficha y filtros anteriores sin modificar evaluaciones guardadas. Una familia existente sin normas muestra un estado vacío; un ID inexistente muestra un error y no cambia la selección válida. Tras registrar una familia de ejemplo ISO/IEC 25010 desde administración, aparece en el selector sin editar código ni recompilar. |

**Aporte Ricardo, 2026-11-30 (propuesto).** Los criterios RF-15/RF-16 requieren revisión de Julio (AN)
y verificación de Andrés (QA); no implican validación de E05/E06. RF-16 operacionaliza §4.1 de la guía
y el acuerdo docente registrado en el README; la Tabla 2 termina en RF-15. Los grupos e importación
JSON/YAML corresponden al alcance técnico del equipo. Casos y trazabilidad se incorporarán con QA antes
de la implementación. No se modifican los criterios de otros responsables en este aporte.

## 4. Requisitos no funcionales
| ID | Atributo | Criterio de aceptación | Responsable |
| --- | --- | --- | --- |
| RNF-01 | Usabilidad | Marcar un ítem en menos de 3 clics desde la ficha | Julio |
| RNF-02 | Persistencia | Las evaluaciones se conservan al cerrar y reabrir | Ricardo |
| RNF-03 | Seguridad | Contraseña cifrada (hash); roles limitan edición | Ricardo |
| RNF-04 | Rendimiento | Ficha y lista cargan en < 2 s en un equipo de laboratorio | Andrés |
| RNF-05 | Mantenibilidad | Git, README, instalación y comentarios en módulos principales | Todos |
| RNF-06 | Portabilidad | Se instala en otro equipo siguiendo el manual técnico | Ricardo / Jordy |
| RNF-07 | Accesibilidad | Contraste legible, texto alternativo, navegación con teclado | Julio |

## 5. Reglas de negocio
- Cumplimiento (%) = (C + 0,5·P) / (T − NA) × 100. Casos límite y redondeo: `docs/adr/0002-reglas-calculo.md`.
- Estados: No iniciado, En inicio, En progreso, Casi conforme, Conforme (Tabla 4).

## 6. Restricciones de diseño
Aplicación web, 3 capas, contenido en BD/JSON, solo enlaces a documentos oficiales.

## 7. Verificación (Andrés)
- [ ] Cada requisito es verificable y tiene criterio de aceptación
- [ ] Sin ambigüedades ni contradicciones
- [ ] Cada requisito tiene fila en la matriz de trazabilidad
