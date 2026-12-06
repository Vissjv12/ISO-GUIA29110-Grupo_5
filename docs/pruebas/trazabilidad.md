# E08 · Matriz de trazabilidad

| Campo | Valor |
| --- | --- |
| ID | E08 |
| Versión | 0.1 |
| Elabora | Andrés (QA) |
| Revisa | Julio (requisitos), Ricardo (diseño), cada dueño (código y pruebas) |
| Aprueba | — |
| Estado | Borrador |
| Fecha | AAAA-MM-DD |
| Base en la guía | Tabla 7 (IS: diseño trazable a los requisitos; matriz de trazabilidad) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |

---


| Requisito | Módulo | Dueño | Diseño (sección) | Código (archivo) | Caso de prueba | Resultado | Evidencia |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RF-01 | M1 | Julio | | `frontend/src/modules/biblioteca/Biblioteca.jsx` | CP-M1-01 | Parcial: filtro e índice comprobados con dos normas de demostración | PR #1 |
| RF-02 | M2 | Julio (+ autores) | | `frontend/src/modules/ficha/Ficha.jsx` | CP-M2-01 | Fichas de demostración y vínculo interno comprobados en Chrome | PR #1 |
| RF-03 | M1 | Julio | | `frontend/src/modules/biblioteca/Biblioteca.jsx` | CP-M1-02 | Mapa y apertura por teclado comprobados en Chrome | [Captura](../evidencias/m1-mapa-demo.png) |
| RF-04 | M3 | Julio | | `frontend/src/modules/ficha/Ficha.jsx` | CP-M3-01 | Etiquetas gratuito y de pago comprobadas. Se verificó el destino del enlace gratuito en la interfaz | PR #1 |
| RF-05 | M4 | Andrés | | | CP-EVAL-01, CP-EVAL-02, CP-E2E-01 | Casos escritos; pendiente de implementación | |
| RF-06 | M4 | Andrés | | | CP-EVAL-03, CP-EVAL-10, CP-EVAL-13, CP-EVAL-14, CP-CONT-01, CP-E2E-01 | Casos escritos; pendiente de implementación | |
| RF-07 | M4 | Andrés | | | CP-EVAL-04, CP-EVAL-05, CP-EVAL-06, CP-EVAL-13, CP-E2E-01 | Casos escritos; pendiente de implementación | |
| RF-08 | M4 | Andrés | | | CP-EVAL-07, CP-EVAL-08, CP-EVAL-09, CP-E2E-01 | Casos escritos; pendiente de implementación | |
| RF-09 | M5 | Andrés | | | CP-CALC-01 a CP-CALC-03, CP-M5-01, CP-M5-02, CP-M5-06 a CP-M5-08, CP-M5-13, CP-E2E-01 | Parcial: los CP-CALC están automatizados en el PR 6 (sin fusionar); el resto, pendiente de implementación | |
| RF-10 | M5 | Andrés | | | CP-CALC-01 a CP-CALC-07, CP-M5-01, CP-M5-03, CP-M5-08, CP-M5-12, CP-E2E-01 | Parcial: los CP-CALC están automatizados en el PR 6 (sin fusionar); el resto, pendiente de implementación | |
| RF-11 | M5 | Andrés | | | CP-M5-06, CP-M5-11, CP-E2E-01 | Casos escritos; pendiente de implementación | |
| RF-12 | M5 | Andrés | | | CP-M5-04, CP-M5-05, CP-E2E-01 | Casos escritos; pendiente de implementación | |
| RF-13 | M6 | Jordy | ADR 0003 | | CP-M6-01, CP-M6-02, CP-M6-03 | Pendiente de implementación | |
| RF-14 | M5 | Andrés | | | CP-M5-09, CP-M5-10, CP-E2E-01 | Casos escritos; pendiente de implementación | |
| RF-15 | M7 | Ricardo | | | | | |
| RF-16 | M1/M7 | Ricardo | | | | | |
| RNF-01 | M2/M4 | Julio | | | CP-M4-01 | Pendiente de integración | |
| RNF-02 | — | Ricardo | | | | | |
| RNF-03 | — | Ricardo | | | | | |
| RNF-04 | — | Andrés | | | CP-RNF-04 | Caso escrito; sin ejecutar | |
| RNF-05 | — | Todos | | | | | |
| RNF-06 | — | Ricardo / Jordy | | | | | |
| RNF-07 | M1–M3 | Julio | | `frontend/src/styles.css` | CP-M1-03 | Parcial: activación por teclado, foco en ficha y ancho móvil comprobados | [Captura](../evidencias/m1-mapa-demo.png) |
