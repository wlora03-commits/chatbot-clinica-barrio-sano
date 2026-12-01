---
estado: "bloque 2 — prototipo visual y respuestas simuladas"
actualizado: 2026-12-01
---

# Estado del proyecto

## Hecho

- Se adoptó la composición documental del proyecto de referencia.
- Se documentaron el encargo, el alcance y las rutas obligatorias a una persona.
- Se dejó separada la agenda en vivo de los documentos estáticos.
- Se creó una interfaz responsive de recepción virtual.
- Se implementó un hook Python externo que guarda el JSON fuera del proyecto y se integró con el prototipo local.
- Se simulan respuestas para agenda, seguros, coordinación y persona. La preparación deriva a coordinación porque CLI-03 sigue pendiente.
- Se añadió una plantilla de `doGet` para Apps Script sin conectar todavía datos reales.
- Se comprobó el prototipo en navegador para agenda, coordinación y derivación por síntoma.
- Se ejecutaron en Chrome local las cuatro conversaciones rectoras: agenda, preparación, coordinación y persona.
- Se probó el hook Python externo: guarda solo tema/checkpoint/fecha con permisos privados, retoma en un chat nuevo y borra la memoria al detectar un asunto sensible.

## Siguiente bloque

1. Reemplazar las fuentes simuladas por documentos aprobados cuando la clínica los suministre.
2. Conectar CalendarApp para leer huecos libres sin exponer nombres.
3. Añadir el registro técnico sin datos personales.
4. Ejecutar las demás filas de `pruebas/aceptacion_demo.md` antes de cerrar el bloque visual.
5. Definir una arquitectura de backend para producción; Apps Script no ejecuta el hook Python local.

## Bloqueos

- Falta el contenido aprobado de preparación de análisis; el bot no debe inventarlo.
- Falta la dirección de correo o canal interno para coordinación.
- Falta definir la fuente de la agenda de CalendarApp.
