# E01 · Enunciado del trabajo

> **Actividad académica simulada.** El rol de cliente (CL) lo representa un integrante del equipo (Ricardo), según lo indicado por el docente.

| Campo | Valor |
| --- | --- |
| ID | E01 |
| Versión | 0.2 (Enunciado v0 para revisión) |
| Elabora | Ricardo (CL simulado) emite la v0 |
| Revisa | Jordy (GP) con el CL |
| Aprueba | Ricardo (CL simulado), después de la revisión del GP |
| Estado | Borrador v0; pendiente de revisión por Jordy y aprobación del CL |
| Fecha | 2026-11-30 |
| Base en la guía | Tabla 7 (GP, primer ítem: Enunciado del trabajo [revisado]); Tablas 8 y 9 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-11-30 | Ricardo (CL simulado), con apoyo de Codex | Enunciado v0: alcance, entregables, aceptación y pendientes para el GP |

---


> Primer documento del proyecto. El CL emite la v0 (día 1); el GP la revisa con el CL y se publica la versión
> **[revisada]** (día 2). Cualquier cambio posterior pasa por una solicitud de cambio (docs/gestion/cambios/).

## 1. Cliente y organización
- Organización (ficticia) propuesta: SoftAndes S.A.S.; nombre pendiente de confirmación en E00.
- Representante (CL simulado): Ricardo
- Proveedor: equipo de desarrollo (Julio, Andrés, Jordy, Ricardo como LT)

## 2. Descripción del producto
Aplicación web «ISO-Guía 29110»: biblioteca digital de la familia ISO/IEC 29110, acceso a los documentos
oficiales, listas de verificación por norma y tablero del estado de aplicación en una organización.

## 3. Alcance
**Dentro del alcance**
- Módulos M1 a M7 (Tabla 1 de la guía); M1–M5 indispensables.
- Todas las partes de la Tabla 6 cargadas con ficha y lista de verificación (≥ 5 ítems; 5-1-2 completa).
- Administración de familias de normas implementada (registrar otra familia sin modificar el código).
- RF-01 a RF-15 de la Tabla 2 y RNF-01 a RNF-07 de la Tabla 3.
- RF-16 del equipo: seleccionar y cambiar la familia activa. Hace verificable la extensibilidad de §4.1;
  no es un código de requisito de la Tabla 2 del docente.

**Orden de construcción propuesto**
- Priorizar la integración de M1–M5, indispensables según la nota de la Tabla 1.
- Diseñar desde el inicio la persistencia, los roles y la relación familia–contenido para no bloquear M1–M5.
- Completar M6 y M7 para la calificación máxima; su menor prioridad de construcción no los elimina del alcance.
- Para M6, proponer PDF como formato inicial: RF-13 y la Tabla 9 permiten PDF u hoja de cálculo.
  Jordy debe confirmar esta opción en el plan; no se comprometen ambos formatos en esta v0.

**Fuera del alcance**
- Redistribuir documentos ISO de pago.
- Certificación real de organizaciones (los estados son una convención académica).
- Procesar pagos o vender normas; el acceso se limita a fuentes oficiales o institucionales autorizadas.
- Garantizar que una autoevaluación equivalga a una certificación o auditoría acreditada.

## 4. Entregables (Tabla 9)
1. Repositorio Git con commits de los cuatro integrantes.
2. Sistema funcional instalado o desplegado, con usuario de prueba para el docente (Tabla 9).
   El README del equipo propone despliegue web; URL y alojamiento quedan por acordar.
3. Informe técnico (PDF, APA 7).
4. Evidencias del Perfil Básico: enunciado revisado, plan, actas, cambios, pruebas y aceptación;
   entrega en PDF o carpeta comprimida según la Tabla 9.
5. Manual de usuario y manual técnico de instalación en PDF.
6. Reporte de evaluación de una organización de ejemplo, generado por el propio sistema, en PDF
   u hoja de cálculo; PDF es la propuesta inicial para M6.
7. Presentación y demostración de 10 minutos.

## 5. Restricciones
- Aplicación web; lenguaje libre, justificado en el informe; arquitectura de al menos 3 capas.
- Contenido de normas en BD o JSON/YAML, editable sin recompilar.
- Paráfrasis propia y cita APA 7; solo enlaces a fuentes oficiales o institucionales.
- Duración de referencia: dos semanas, como indica la portada de la guía y confirma Ricardo el 2026-11-30.
  La Tabla 8 distribuye actividades en tres semanas: Jordy debe ajustar las fases en E02 y confirmar el
  calendario en E00. No se fija aquí una fecha de inicio, hitos diarios ni una fecha de entrega.
- Fecha exacta de entrega: pendiente de consultar Moodle; no conocida por Ricardo al emitir esta v0.
- Stack propuesto, todavía sujeto al contrato de Fase 0: React + Vite, FastAPI, SQLAlchemy y SQLite;
  justificación en ADR 0001. Las herramientas no son una imposición de la guía.

## 6. Instrucciones de entrega
- Medio: Moodle, conforme a lo que habilite el docente; confirmar los campos de carga y la fecha.
- Adjuntar los enlaces al repositorio y al sistema o instalador, el informe técnico, las evidencias,
  los manuales y el reporte de ejemplo. Preparar la exposición de 10 minutos.
- Formato de documentos: APA 7, Times New Roman 12, interlineado 1,5, sangría 1,27 cm.

## 7. Criterios generales de aceptación
- M1–M5 funcionan integrados: navegar biblioteca y fichas, abrir fuente oficial, registrar una organización,
  responder C/P/NC/NA con evidencias y consultar porcentajes, estados y brechas.
- Las 14 partes de la Tabla 6 tienen ficha con los campos de M2, fuentes y enlace con tipo de acceso
  verificado. Cada parte tiene al menos cinco ítems; 29110-5-1-2 cubre todas las tareas GP e IS (§6).
- El cálculo respeta la fórmula de §4.5. Los casos no definidos y los límites decimales requieren el
  acuerdo del CL y QA en ADR 0002; ese ADR sigue propuesto, no aprobado por este Enunciado.
- Se conservan las evaluaciones tras cerrar y abrir; la ficha y lista cargan en menos de dos segundos
  en el equipo de laboratorio; marcar un ítem desde la ficha requiere como máximo dos clics.
- Las contraseñas se almacenan mediante hash y los permisos se comprueban en el backend.
- M6 genera el reporte y M7 administra contenido y usuarios por rol. Se demuestra el alta de otra familia
  (por ejemplo ISO/IEC 25010) y su consulta sin modificar código, con datos de prueba identificados.
- El sistema se instala en otro equipo siguiendo el manual técnico y cuenta con usuario de prueba.
- Se entregan los siete productos de §4 y las evidencias de revisión, pruebas y participación individual.

Estos son criterios propuestos para revisión. La especificación E05 detalla los escenarios; Andrés verifica
antes de la validación del CL en E06. Este documento no afirma que ya se ejecutaron o aprobaron pruebas.

## 7.1 Pendientes que impiden publicar E01 como [revisado]
| Pendiente | Responsable de aportar | Evidencia esperada |
| --- | --- | --- |
| Fecha Moodle, inicio y distribución de las fases en dos semanas | Jordy, con el equipo | Calendario en E00/E02 |
| Horas disponibles y estimación de tareas | Cada integrante | Filas personales en E02 |
| Organización de ejemplo y canal de coordinación | Equipo; registra Jordy | Acuerdo E00 |
| Stack, esquema, API y reglas del cálculo | Equipo; Ricardo, Julio y Andrés según propiedad | Revisión y decisiones registradas en E00 y contratos |
| Observaciones de alcance y entregables | Jordy (GP) | Registro §8 con respuesta del CL |

## 8. Registro de la revisión (GP + CL)
| Fecha | Observación del GP | Respuesta / acuerdo del CL |
| --- | --- | --- |
| | | |

Pendiente de realizar. No se registran observaciones ni firmas en nombre de Jordy o del cliente.

## Firmas

| Rol | Nombre | Firma / aprobación (PR o comentario) | Fecha |
| --- | --- | --- | --- |
| CL (simulado) | Ricardo | | |
| GP | Jordy | | |
