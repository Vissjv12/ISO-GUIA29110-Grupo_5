# Preparación de URL pública · Ricardo (LT)

Fecha de consulta: 2026-12-08. Estado: propuesta preparada; sin cuenta, servicio creado ni URL verificada.
Restricción confirmada por mí: solo opciones gratuitas, sin contratación ni tarjeta de pago.

## Opción a comprobar: Railway Free

La documentación actual anuncia $5 mensuales de uso sin tarjeta, un volumen de 0,5 GB y dominio
*.up.railway.app. El servicio puede dormir y se detiene si agota el crédito; no equivale a alojamiento
ilimitado ni garantiza estar disponible durante toda la evaluación. Al crear la cuenta se deben confirmar
el plan, las condiciones efectivas y la posibilidad de desplegar desde el repositorio.
Fuentes: [Free plan](https://docs.railway.com/pricing/free-plan),
[planes](https://docs.railway.com/pricing/plans) y [volúmenes](https://docs.railway.com/volumes/reference).

Propongo un solo servicio con el Dockerfile existente, una sola réplica y volumen en /data. Así se
conservan SQLite y archivos y no es necesario migrar la base para esta entrega. No he creado recursos.

## Pasos cuando dispongamos de cuenta

1. Crear/iniciar sesión en Railway y comprobar que se mantiene el plan sin tarjeta. Si requiere pago,
   detener la configuración y comunicarlo; no pasar a Hobby sin una nueva decisión.
2. Elegir el repositorio ISO-GUIA29110-Grupo_5, la rama revisada que se desplegará y la raíz del proyecto.
   El Dockerfile de la raíz compila React y ejecuta FastAPI; no usar solo frontend ni mocks.
3. Antes de usar datos reales, adjuntar un volumen persistente de 0,5 GB montado en /data.
4. Configurar variables privadas del servicio:

   ```text
   DATABASE_URL=sqlite:////data/iso-guia.db
   EVIDENCE_DIR=/data/evidencias
   FRONTEND_DIST=/app/frontend/dist
   JWT_SECRET=<generar secreto nuevo, estable, al menos 32 caracteres>
   ADMIN_CORREO=<correo inicial exclusivo de esta instalación>
   ADMIN_PASSWORD=<contraseña nueva exclusiva de esta instalación>
   ```

   No copiar claves de instalaciones locales a documentos/Git. El Dockerfile ya admite PORT inyectado
   por Railway y sirve interfaz/API en el mismo origen. No se necesita publicar 8080/8085 del equipo local.
5. Configurar healthcheck /salud y generar el dominio HTTPS del servicio. Registrar commit e imagen.
6. Ingresar como administrador y crear desde M7 una cuenta docente con rol evaluador. El proveedor
   ejecuta Dockerfile, no iniciar.bat: la cuenta docente no se crea automáticamente allí.
7. Probar catálogo integrado, acceso por roles, evaluación, evidencia adjunta y PDF. Reiniciar/redeploy
   conservando el volumen y confirmar datos y evidencia. Registrar URL, tiempos, resultados y límites
   en E16; comunicar al docente únicamente su cuenta por el canal acordado.
8. Comprobar consumo/crédito y arranque tras inactividad antes de la demo. Conservar el instalador
   y el respaldo como alternativa, sin afirmar disponibilidad pública permanente.

Fuentes de configuración: [Dockerfile](https://docs.railway.com/builds/dockerfiles) y
[healthchecks/PORT](https://docs.railway.com/deployments/healthchecks). No agregué railway.json/toml:
Railway declara deprecada su antigua configuración como código para servicios nuevos; estas instrucciones
usan el Dockerfile y ajustes del servicio. [Referencia](https://docs.railway.com/config-as-code/reference).

## Alternativas y portabilidad

Vercel Functions no conserva SQLite ni adjuntos en su /tmp entre instancias: trasladar solo el backend
allí no acredita RNF-02. Requeriría diseñar almacenamiento externo y revisar el alcance, no solo subir
el mismo proyecto. [Fuente](https://vercel.com/docs/functions/runtimes#file-system-support).
Fly.io ofrece una prueba limitada a 2 horas de máquina o 7 días, con parada automática; no la adopto
como opción gratuita permanente. [Fuente](https://fly.io/docs/about/free-trial/).

Docker Desktop es una dependencia de la instalación, no una pérdida automática de portabilidad.
RNF-06 exige ejecutar la instalación en otro equipo siguiendo E18 y documentar el resultado. Una URL
ayuda al acceso del docente, pero tampoco reemplaza por sí sola ese caso ni la validación de persistencia.

**Pendiente externo:** contar con una cuenta Railway disponible y verificar sus límites efectivos.
No hay servicio contratado, gasto autorizado ni URL que se pueda añadir aún al informe.
