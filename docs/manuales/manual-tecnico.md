# E18 · Manual técnico de instalación y mantenimiento

| Campo | Valor |
| --- | --- |
| ID | E18 |
| Versión | 0.1 |
| Elabora | Ricardo (LT) |
| Revisa | Jordy prueba en otro equipo (RNF-06) |
| Aprueba | — |
| Estado | Borrador |
| Fecha | AAAA-MM-DD |
| Base en la guía | Tabla 7 (IS: documento de mantenimiento); Tabla 9; RNF-05, RNF-06 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |

---


## 1. Requisitos previos
## 2. Instalación del backend
## 3. Instalación del frontend
## 4. Configuración (.env)
## 5. Carga de contenido (contenido/normas)
## 6. Ejecución de pruebas
## 7. Despliegue
## 8. Mantenimiento
### Cuentas de usuario (M7)

`backend/app/api/usuarios.py` usa los modelos existentes, sin migración de tablas. Solo admin accede;
DELETE deshabilita sin borrar Usuario. En PUT, omitir password o enviar null conserva el hash actual.
Use una BD de desarrollo separada y ADMIN_CORREO/ADMIN_PASSWORD para probar. Ejecute
`python -m pytest tests/test_admin_usuarios.py` desde backend. El modo mock no administra cuentas;
la instalación y variables están documentadas en `backend/README.md`.

- Registrar una nueva familia de normas
- Respaldos
- Actualizar enlaces oficiales
## 9. Solución de problemas
