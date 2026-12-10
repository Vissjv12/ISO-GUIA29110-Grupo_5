# E18 · Manual técnico de instalación y mantenimiento

| Campo | Valor |
| --- | --- |
| ID / versión | E18 / 0.3 |
| Elabora | Ricardo (LT) |
| Revisa | Jordy; prueba en otro equipo por persona ajena a la implementación |
| Estado / fecha | Revisado por LT; exportación para entrega / 2026-12-09 |
| Base en la guía | Tabla 7 (IS), Tabla 9; RNF-02, RNF-05 y RNF-06 |

## 1. Requisitos previos

Windows con Docker Desktop instalado, motor de contenedores Linux activo y Docker Compose disponible.
Se requiere Internet para descargar imágenes y dependencias en la primera instalación. Docker administra
Python 3.12 y Node 22; no es necesario instalarlos por separado para esta modalidad.
El puerto local 8080 debe estar libre. Extraer el paquete completo en una carpeta con permisos de escritura.

## 2. Instalación y acceso

1. Abrir Docker Desktop y esperar a que el motor esté listo.
2. Ejecutar `iniciar.bat` desde la carpeta extraída. Esperar a «Sistema listo»; la primera compilación
   puede tardar varios minutos. El script de PowerShell solo modifica esta instalación y crea recursos Docker.
3. Abrir http://127.0.0.1:8080. Consultar `acceso-local.txt`: contiene un administrador y un docente
   con rol evaluador, ambos con contraseñas aleatorias. Entregar al docente solo sus datos de acceso.
4. Iniciar sesión. La cuenta docente accede a Biblioteca, Evaluaciones y Tablero; Administración
   requiere la cuenta de administrador. Seguir E17 para evaluar y descargar el PDF.

El programa crea `.env` y `acceso-local.txt` localmente. Son privados y están excluidos de Git y de la
imagen. No compartirlos ni sustituirlos por claves del repositorio. El JWT se conserva entre reinicios.
Si se cambia una contraseña desde Administración, actualizar el registro privado correspondiente.
`ADMIN_PASSWORD` inicializa el administrador de una base nueva; cambiar `.env` no cambia una cuenta existente.

## 3. Detener y volver a iniciar

Ejecutar `detener.bat` para detener, sin borrar datos. Volver a ejecutar `iniciar.bat` para iniciar
con la misma configuración y volumen. También se puede usar `docker compose stop` desde la carpeta.
Cerrar la pestaña del navegador no detiene el contenedor. Se debe volver a iniciar sesión al recargar.

## 4. Configuración

| Variable de `.env` | Uso |
| --- | --- |
| COMPOSE_PROJECT_NAME | Identifica los recursos Docker; inicialmente iso-guia. Conservarlo para reutilizar el volumen |
| ISO_GUIA_PUERTO | Puerto local; 8080 inicialmente |
| JWT_SECRET | Clave aleatoria estable para firmar tokens; conservarla |
| ADMIN_CORREO / ADMIN_PASSWORD | Administrador inicial de una base nueva |
| DOCENTE_CORREO / DOCENTE_PASSWORD | Cuenta evaluador creada por el instalador |

Para otro puerto, editar `ISO_GUIA_PUERTO` y ejecutar `iniciar.bat`; por ejemplo, 8089 abre
http://127.0.0.1:8089. En una instalación nueva también se admite `iniciar.bat -Puerto 8089`.
La configuración existente prevalece sobre este parámetro.

SQLite y evidencias se guardan en `/data`, montado sobre `iso-guia_datos`. Las rutas API preceden a
los archivos estáticos del frontend. Se publica solo en 127.0.0.1; esta modalidad no expone el sistema
como servicio remoto. Para alojamiento público se requiere HTTPS y un volumen persistente.

## 5. Contenido y mantenimiento M7

La primera carga importa `contenido/normas/*.json`, validado contra el esquema v1.0. Una tabla técnica
`CargaSemilla` registra archivo y huella SHA-256: reiniciar con los mismos JSON no resucita normas
eliminadas ni sobrescribe ediciones de M7. Un JSON nuevo o modificado vuelve a importarse.

Solo un administrador administra usuarios y familias. DELETE de usuario deshabilita la cuenta y
conserva su identidad histórica. PUT sin contraseña mantiene el hash. El servidor rechaza retirar
el propio rol admin o deshabilitar la cuenta actual. Las fichas editadas publican nuevas versiones;
las evaluaciones conservan la versión anterior. El contenido con evaluaciones no se puede eliminar.
Después de importar una ficha de otra familia, comprobar el selector de Biblioteca y las rutas por familia.

## 6. Respaldo y restauración

Antes de actualizar, detener para copiar SQLite y evidencias en estado consistente:

```powershell
docker compose stop
New-Item -ItemType Directory -Path respaldo-2026-12-08/datos
docker compose cp app:/data/. ./respaldo-2026-12-08/datos/
Copy-Item -LiteralPath .env -Destination ./respaldo-2026-12-08/.env
Copy-Item -LiteralPath acceso-local.txt -Destination ./respaldo-2026-12-08/acceso-local.txt
```

Usar una carpeta de respaldo nueva con la fecha correspondiente; contiene información privada.
Volver a ejecutar `iniciar.bat` tras el respaldo. Conservar también el paquete/commit de esa versión.
No usar `docker compose down -v`: elimina el volumen y los datos.

Para restaurar en una instalación detenida, conservar una copia de los datos actuales, usar el paquete
compatible del respaldo, reponer su `.env` y `acceso-local.txt`, ejecutar `docker compose build`, después `docker compose create` y copiar:
`docker compose cp ./respaldo-2026-12-08/datos/. app:/data/`. Luego ejecutar `iniciar.bat` y comprobar
login, evaluaciones y evidencias. La restauración se hace sobre una instalación propia, nunca sobre
un volumen compartido con otra aplicación.

## 7. Actualización y pruebas

Respaldar primero. Incorporar la versión revisada del proyecto sin sustituir `.env` ni el volumen.
Ejecutar `iniciar.bat`: `docker compose up --build` compila la nueva versión y conserva los datos.
Registrar el commit o identificador del paquete en E16. No editar directamente la base SQLite.

Pruebas del paquete instalado:

```powershell
docker compose ps
docker compose exec app python -m pytest backend/tests -q -p no:cacheprovider
```

Para desarrollo separado: seguir `backend/README.md` y `frontend/README.md`.
Las pruebas y compilación del frontend se ejecutan desde `frontend` con `npm ci`, `npm test`
y `npm run build`. El modo con API requiere `VITE_API_URL=http://localhost:8000`;
sin esa variable, Biblioteca usa datos simulados y no acredita integración.

## 8. Solución de problemas

- Docker no disponible: abrir Docker Desktop, activar contenedores Linux y esperar al motor.
- Puerto ocupado: configurar un puerto libre en `.env` y volver a iniciar.
- Inicio o construcción fallidos: revisar Internet y `docker compose logs --tail 100 app`.
  No copiar secretos ni datos privados al informe.
- Credenciales incorrectas tras restaurar: usar las cuentas del respaldo. El instalador no cambia
  contraseñas de cuentas existentes; un administrador puede editarlas en M7.
- Error 409 al eliminar: el contenido tiene evaluaciones o existe una restricción de integridad.
  No eliminar el volumen para eludirla.
- Error 422 al importar: revisar el esquema, familia seleccionada y mínimo de cinco ítems.

## 9. Registro de portabilidad RNF-06

Jordy coordina la instalación en otro equipo por alguien ajeno a la implementación. Registrar equipo,
SO, versión de Docker, paquete/commit, pasos, tiempos y resultados de login, catálogo, evaluación,
PDF y reinicio. Adjuntar evidencia y observaciones en E16. Este manual y las pruebas locales no
representan por sí solos un resultado conforme de RNF-06.

## 10. Puerto e identidad de instalación

ISO_GUIA_PUERTO es la entrada desde el navegador; Docker la dirige al puerto 8000 del contenedor.
Puede usarse 8080 si está libre. COMPOSE_PROJECT_NAME identifica también el volumen: conservar el
mismo nombre mantiene los datos. Cambiar solo el puerto no cambia contraseñas ni crea una base nueva.
Un 401 tras arrancar puede indicar que .env no coincide con cuentas de un volumen anterior. Conservar
la configuración original o recuperar acceso desde el administrador; no eliminar el volumen para probar.
Para una copia nueva e independiente se puede elegir otro nombre de proyecto, dejando claro que empieza
con datos separados. No regenerar .env de una instalación existente como si cambiase sus contraseñas.
Con cuentas ya creadas se puede iniciar desde VS Code con docker compose up --build -d --wait y detener
con docker compose stop. Estos comandos no ejecutan el alta inicial del docente de iniciar.bat.

## 11. Instancia pública y versión de entrega

La demostración está disponible en https://aware-renewal-production-d8eb75fa.up.railway.app/.
El 9-dic se comprobaron salud y catálogo públicos con 14 fichas y cero errores. El acceso del docente
se comunica por el canal de entrega; no se publican contraseñas en el manual. El registro de instalación
de Jordy se encuentra en docs/pruebas/resultados/2026-12-09-rnf06-jordy.md.
Antes de la entrega final, fijar en E16 el commit de la instancia, el paquete y su checksum y comprobar
la cuenta docente. No sustituir un paquete validado por otra rama sin revisar sus cambios.
