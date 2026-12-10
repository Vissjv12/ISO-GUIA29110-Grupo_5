# Entrega e instalación · Ricardo

Fecha: 2026-12-08. Modalidad: instalador Docker; revisión cruzada y prueba en otro equipo pendientes.

Como líder técnico, adopto la entrega mediante instalador que permite la Tabla 9 de la guía
(«URL o instalador»). Preparé `compose.yaml`, `iniciar.bat`, `detener.bat` y el manual técnico E18.
La instalación usa Docker Desktop y no requiere contratar alojamiento. No se ha creado una URL pública.
Si el docente solicita una URL, coordinaré con Jordy una plataforma con almacenamiento persistente
antes de publicar; esa actividad no forma parte de esta comprobación local.

## Comportamiento de la instalación

- React compilado y FastAPI se entregan en el mismo contenedor y origen; no se usan mocks.
- `iniciar.bat` comprueba Docker, genera secretos exclusivos si falta `.env`, construye la imagen,
  espera `/salud` y crea una cuenta de evaluador para el docente. Guarda las cuentas en `acceso-local.txt`.
- La aplicación se publica en http://127.0.0.1:8080, accesible desde el equipo instalado.
- El volumen `iso-guia_datos` conserva SQLite y archivos de evidencia; `.env` conserva la clave JWT.
  Detener e iniciar no elimina los datos. Con los mismos archivos de normas, las huellas SHA-256
  evitan que la carga semilla sobrescriba los cambios realizados desde M7.
- Docker e Internet son necesarios en la primera construcción. Las fichas oficiales enlazadas requieren
  conexión para abrir el catálogo de ISO. El instalador no incluye los documentos ISO protegidos.

El costo previsto de esta modalidad es $0 con Docker Desktop ya disponible; no hay contratación de servicios.
Las instrucciones completas y el respaldo están en [E18](../manuales/manual-tecnico.md).
La cuenta del docente se comparte por el canal de entrega; no se publica ninguna contraseña en Git.

## Evidencia y pendientes

El 2026-12-07 comprobé la imagen Docker local: interfaz, login, catálogo de 12 fichas, evaluación,
PDF, persistencia de una evaluación y validez del token tras reiniciar. El instalador del 2026-12-08
se registra por separado en [resultados](../pruebas/resultados/2026-12-08-instalador-ricardo.md).

Para cerrar E16 y RNF-06 falta que una persona ajena a la implementación instale el paquete en otro
equipo siguiendo solo E18 y registre: equipo/SO, commit, tiempos, `/salud`, login del docente,
catálogo, evaluación, PDF, permisos y conservación de datos tras reiniciar. La prueba local no
sustituye esa evidencia ni firma la aceptación E20.

## Seguimiento de URL pública (8-dic)

Con la restricción de solo servicios gratuitos, preparé el [procedimiento de hosting](hosting-gratuito.md)
para evaluar Railway Free con volumen /data. Falta cuenta y prueba del servicio; no declaro URL obtenida.
El instalador sigue disponible como alternativa. No se cambia la configuración privada de quienes ya
lo ejecutan ni se reemplaza su volumen con una instalación nueva.
