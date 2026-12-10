# Revisión de cierre · Ricardo (LT y CL simulado)

Fecha: 2026-12-09. Base de trabajo: rama de cierre de Jordy `a9dc2b1`; contraste con develop `9933009`.

## Trabajo que completé

- Revisé el ZIP evidencias.zip: HTML, índice y cinco imágenes; 23 enlaces relativos salen de esa carpeta
  y no incluyen su documento de destino en el ZIP. Sirve para la vista PDCA, no reemplaza docs/ completos.
- Revisé y actualicé mis secciones 4–6: estado M6/M7, rutas administrativas, CargaSemilla, hash de contraseñas,
  despliegue de mismo origen y límites reales de la prueba pública.
- Actualicé E18 v0.3, exporté el PDF y revisé visualmente sus tres páginas.
- Comprobé por HTTP público la URL https://aware-renewal-production-d8eb75fa.up.railway.app/:
  interfaz y familias responden 200; salud informa 14 JSON publicados y cero errores.
  No ejecuté un login remoto ni un reinicio de Railway y no infiero la identidad exacta del commit desplegado.
- Preparé E20 v0.5 con resultados y observaciones por criterio, sin firmarlo por anticipado.

## Nuevo E15 y requisito de independencia

Andrés redactó E15 v0.2 en #70 (`235dea8`): 179 pruebas, cobertura del backend declarada del 96 %,
clasificación de defectos y nueve pendientes. Las cifras se citan de su informe; no repetí esa medición.
Debe revisarse junto con #69 (E2E) y #68 (README de scripts).

El informe RNF-06 de Jordy existe en la rama de cierre y dice que instaló en su equipo siguiendo E18.
E15 lo conserva sin ejecutar. Además, E05 dice «una persona que no escribió el código», mientras ese
informe identifica independencia solo respecto del autor del instalador. Solicito conciliarlo con QA;
no cambio el criterio para dar por cumplida una prueba ni doy la prueba por inexistente.

## Lo que falta de mi cierre

1. Coordinar ejecutor externo y otro equipo, o conseguir la revisión de QA que acredite exactamente el
   criterio vigente con evidencia existente. Registrar sin estimar resultados de instalación y ejecución.
2. Recoger la medición RNF-04 del mismo equipo y repetición independiente de CP-E2E-01 que solicita E15.
3. Confirmar con Jordy usuario docente y commit de la URL, paquete final y checksum.
4. Decidir E20 expresamente después de revisar el dictamen conciliado. Quedan pendientes mis horas reales
   y las conformidades E00/E02/E04; no las firmé por terceros ni atribuí aprobación retroactiva.

Mi manual y revisión técnica están preparados. No fusioné main ni creé tag v1.0; esos pasos requieren
el cierre del paquete y la decisión de aceptación correspondiente.
