# Entregables

- `Index.html`: prototipo navegable con datos simulados y rutas de respuesta.
- `Code.gs`: plantilla mínima para publicar la interfaz como Web App de Apps Script.

## Hook Python para retomar

El hook real es el script externo `~/Library/Application Support/Clinica Barrio Sano/chat_memory_hook.py`.
Inícialo con:

```sh
python3 "$HOME/Library/Application Support/Clinica Barrio Sano/chat_memory_hook.py" serve
```

Después abre `http://127.0.0.1:8765/entregables/Index.html`. El script guarda el JSON fuera del
proyecto en `~/Library/Application Support/Clinica Barrio Sano/chat_memory_state.json`, con permisos
`600`; la carpeta tiene permisos `700`. `status` muestra solo el tema permitido y `clear` borra el resumen.

El cliente JavaScript de `Index.html` envía únicamente un tema de lista cerrada y un checkpoint fijo.
El hook guarda al ocultar/cerrar la página y tras dos minutos sin actividad; restaura el tema al abrir
otro chat y vence a las 24 horas. No guarda mensajes, nombres, teléfonos, cédulas, seguros ni contenido
clínico. Un tema derivado a una persona borra la memoria y cambia una generación para rechazar escrituras
atrasadas de otras pestañas. No hay un modelo conectado. El JSON no está cifrado ni se sincroniza entre
dispositivos.

Apps Script no ejecuta Python. El hook actual funciona con el prototipo local; producción requiere un
backend aprobado o instalar y ejecutar el servicio en cada equipo que abra el chat.

La agenda, seguros, preparación y coordinación son datos ficticios para demostración. Antes de producción se deben reemplazar por fuentes aprobadas y conectar CalendarApp en el servidor.
