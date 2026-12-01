# Chatbot Clínica Barrio Sano

Prototipo local de recepción virtual con respuestas simuladas. El proyecto no está conectado a una agenda real, fuentes clínicas aprobadas ni un modelo de IA. No crea, cambia ni cancela citas.

## Ejecutar el prototipo local

El hook Python externo sirve el chat y guarda fuera de esta carpeta un resumen JSON mínimo:

```sh
python3 "$HOME/Library/Application Support/Clinica Barrio Sano/chat_memory_hook.py" serve
```

Abre `http://127.0.0.1:8765/entregables/Index.html`. El hook solo guarda una categoría administrativa permitida, un checkpoint fijo y la fecha. No guarda mensajes, nombres, teléfonos, cédulas, números de seguro ni contenido clínico.

La Web App de Apps Script de `entregables/Code.gs` es solo una plantilla; no ejecuta el hook Python local.

## Privacidad

- Las respuestas y la agenda son datos de demostración.
- El contenido de preparación de análisis deriva a coordinación mientras no exista una fuente aprobada.
- `config.toml`, archivos `.DS_Store`, secretos y el JSON local del hook se excluyen de Git.
- Los nombres de especialistas mostrados son ficticios.

Consulta `ESTADO.md` y `documento_clinica_barrio_sano.md` para alcance y pendientes.
