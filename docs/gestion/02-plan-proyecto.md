# E02 · Plan del proyecto

> **Actividad académica simulada.** El rol de cliente (CL) lo representa un integrante del equipo (Ricardo), según lo indicado por el docente.

| Campo | Valor |
| --- | --- |
| ID | E02 |
| Versión | 0.1 |
| Elabora | Jordy (GP) |
| Revisa | Cada integrante (sus tareas y estimaciones); Ricardo (sección 9) |
| Aprueba | Ricardo (CL) |
| Estado | Borrador |
| Fecha | AAAA-MM-DD |
| Base en la guía | Tabla 7 (GP: tareas, estimaciones, calendario, recursos, riesgos, control de versiones) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |

---


## 1. Descripción del producto y alcance
Ver E01 Enunciado del trabajo [revisado], versión ___.

## 2. Objetivos
- Entregar M1–M7 cumpliendo RF-01…RF-15 y RNF-01…RNF-07.
- Generar las evidencias GP e IS del Perfil Básico durante el desarrollo.

## 3. Entregables
Ver E01 §4 y la matriz de documentos del README.

## 4. Composición del equipo y roles
| Integrante | Rol ISO | Rol adicional |
| --- | --- | --- |
| Ricardo | LT + DIS | CL simulado |
| Julio | AN + PR | Usabilidad y accesibilidad |
| Andrés | PR + QA | Motor de cálculo |
| Jordy | GP | Comité de cambios |

## 5. Tareas y estimaciones
*(Cada integrante completa sus filas mediante PR.)*

| ID | Tarea | Responsable | Estimación (h) | Inicio | Fin | Producto |
| --- | --- | --- | --- | --- | --- | --- |
| T-R01 | Modelo ER y diseño de 3 capas | Ricardo | | | | E07 |
| T-J01 | Especificación de requisitos | Julio | | | | E05 |
| T-A01 | Firma del cálculo + pruebas unitarias | Andrés | | | | E14 |
| T-G01 | Plan del proyecto | Jordy | | | | E02 |

## 6. Calendario e hitos
| Hito | Fecha | Criterio |
| --- | --- | --- |
| H1 Contrato de Fase 0 aprobado | | Acta de arranque + ADR 0001/0002 + esquema JSON |
| H2 Requisitos validados | | E06 firmado por el CL |
| H3 M1–M5 integrados | | Pruebas de integración en verde |
| H4 Aceptación | | E20 firmado |

## 7. Recursos
- Humanos: 4 integrantes, ___ h/semana cada uno.
- Herramientas: GitHub (repo, Projects, Actions), React + Vite, FastAPI, SQLite, Playwright.
- Infraestructura de despliegue: ___

## 8. Riesgos
| ID | Riesgo | Prob. | Impacto | Mitigación | Responsable |
| --- | --- | --- | --- | --- | --- |
| R1 | Subestimar la carga de contenido de normas | Alta | Alto | Reparto por persona desde la semana 1 | Jordy |
| R2 | Integración tardía frontend/backend | Media | Alto | Contrato OpenAPI y mocks desde Fase 0 | Ricardo |
| R3 | Enlaces oficiales cambian | Media | Medio | Script de verificación + log fechado | Julio |
| R4 | Commits desbalanceados | Media | Alto | Cada uno documenta y programa en su carpeta | Jordy |
| R5 | Falla del despliegue al final | Media | Alto | Desplegar desde la semana 2 | Ricardo |
| R6 | Plazo de 2 en lugar de 3 semanas | Media | Alto | Recortar M6/M7 primero | Jordy |

## 9. Estrategia de control de versiones *(redacta Ricardo)*
- Ramas: `main` (entregable, protegida), `develop` (integración), `feature/*`, `change/SC-NN-*`, `docs/*`.
- Todo cambio entra por PR con 1 revisión y CI en verde. Convención de commits en CONTRIBUTING.md.
- Versiones: tags `v0.x` por hito, `v1.0` en la entrega.

## 10. Respaldo del repositorio
Respaldo semanal (tag + zip del repositorio en almacenamiento externo). Registro en `respaldos.md` (E13).

## 11. Instrucciones de entrega
Ver E01 §6.

## 12. Gestión de cambios
Procedimiento en `cambios/README.md`.

## 13. Seguimiento y control
Reporte de avance cada 3 días (E10), comparación real contra plan y acciones correctivas (E11).

## 14. (Opcional) Correspondencia PDCA ↔ Perfil Básico
| PDCA | Perfil Básico | Evidencia |
| --- | --- | --- |
| Planificar | GP.1 Planificación | E01, E02 |
| Hacer | GP.2 Ejecución del plan + IS.1–IS.6 | E03–E09, E14, código |
| Verificar | GP.3 Evaluación y control | E10, E15 |
| Actuar | Acciones correctivas, cambios, GP.4 Cierre | E11, E12, E20 |

## Firmas

| Rol | Nombre | Firma / aprobación (PR o comentario) | Fecha |
| --- | --- | --- | --- |
| GP | Jordy | | |
| CL (simulado) | Ricardo | | |
