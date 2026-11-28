# E09a · Plan de pruebas

| Campo | Valor |
| --- | --- |
| ID | E09a |
| Versión | 0.1 |
| Elabora | Andrés (QA) |
| Revisa | Cada dueño de módulo |
| Aprueba | Jordy (GP) |
| Estado | Borrador |
| Fecha | AAAA-MM-DD |
| Base en la guía | Tabla 7 (IS: casos y procedimientos de prueba); sección 4.8 (pruebas automatizadas) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |

---


## 1. Objetivo y alcance
Verificar RF-01…RF-16 y RNF-01…RNF-07, con énfasis en el cálculo de cumplimiento y estados.

## 2. Niveles de prueba
| Nivel | Qué | Herramienta | Responsable |
| --- | --- | --- | --- |
| Estático | Linter + revisión de PR | ruff, ESLint | Todos |
| Unitaria | Cálculo, estados, valores límite | Pytest (cobertura ≥ 80 % en services/) | Andrés |
| Unitaria de interfaz | Componentes | Vitest | Julio, Andrés |
| Integración | API + BD | Pytest + TestClient | Dueño de cada ruta |
| Sistema (E2E) | Flujos completos y familia nueva | Playwright | Andrés |
| Seguridad | Hash y 403 por rol | Pytest | Ricardo |
| No funcional | RNF-01, RNF-04, RNF-07 | Conteo, Lighthouse, axe | Julio, Andrés |
| Portabilidad | RNF-06 | Manual técnico | Jordy |
| Enlaces | RF-04 | scripts/verificar_enlaces.py | Julio |
| Aceptación | Recorrido de RF con el CL | Criterios E01 §7 | Ricardo (CL) |

## 3. Técnicas de diseño
Particiones de equivalencia y valores límite (0; 39,9; 40; 79,9; 80; 99,9; 100; todo NA; sin respuestas).

## 4. Criterios de entrada y salida
- Entrada: requisito con criterio de aceptación y caso escrito.
- Salida: 100 % de casos de prioridad alta aprobados; sin defectos de severidad alta abiertos.

## 5. Gestión de defectos
Issue con plantilla «Defecto», etiqueta `bug`, severidad y enlace al caso.

## 6. Métricas
Casos ejecutados/aprobados/fallidos, defectos por severidad, cobertura, tiempos medidos.
