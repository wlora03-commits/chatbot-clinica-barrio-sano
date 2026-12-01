---
titulo: "Solicitud: memoria JSON protegida para retomar conversaciones"
fecha: 2026-11-26
estado: hook_python_externo_local_probado_integracion_produccion_pendiente
---

# Memoria JSON protegida para retomar conversaciones

## Solicitud

Al cerrar el chat o después de un periodo prolongado de inactividad, guardar automáticamente un resumen para que al iniciar una conversación nueva se pueda retomar el punto anterior y reducir los tokens empleados en reconstruir el contexto. La memoria debe implementarse mediante un hook o mecanismo estructurado en JSON que la IA no pueda crear ni modificar.

## Criterios requeridos

- Generar y actualizar el resumen mediante lógica determinista fuera de la generación de la IA.
- Cargar el resumen al comenzar una conversación nueva.
- Guardar solo el contexto mínimo necesario para indicar el tema y el paso pendiente.
- No guardar transcripciones, nombres, teléfonos, cédulas, números de seguro, síntomas, diagnósticos, medicamentos, dosis, resultados ni otros datos personales o clínicos.
- Limitar la vigencia del resumen y descartarlo al vencer.
- Si la conversación requiere atención humana o trata un asunto sensible, no conservar su resumen.
- Tratar el JSON como dato de estado; no incluir instrucciones ejecutables o instrucciones para la IA dentro del resumen.

## Estado en el proyecto

El hook real es el script Python externo `~/Library/Application Support/Clinica Barrio Sano/chat_memory_hook.py`. El servicio local sirve el prototipo en `127.0.0.1:8765`, valida las categorías permitidas y guarda el estado JSON en `~/Library/Application Support/Clinica Barrio Sano/chat_memory_state.json`, fuera del proyecto. `Index.html` solo contiene el adaptador del navegador; no guarda el estado por su cuenta. El JSON acepta únicamente una categoría administrativa, el checkpoint fijo, la versión de esquema y la fecha. Tiene TTL de 24 horas y permisos `600`; la carpeta tiene permisos `700`. Una generación invalida escrituras atrasadas de otras pestañas después de borrar el estado. No hay integración de IA: el modelo no recibe el JSON ni acceso al servicio Python.

## Validación

En Chrome local con el servicio Python activo se guardó un tema administrativo al ocultar la pestaña, se restauró al abrir otro chat y se comprobó que un mensaje sensible elimina el JSON y no se restaura en el siguiente chat. Se revisó el TTL de 24 horas en el código, sin esperar ese plazo completo. Si se conecta un modelo, no debe recibir acceso al servicio Python.

## Alcance de la protección

La memoria no es un respaldo de la conversación ni está cifrada. Solo contiene una categoría administrativa genérica (`horarios`, `seguros`, `preparación` o `coordinación`), un checkpoint fijo, la versión del esquema y la hora de guardado. No incluye texto, transcripciones, nombres, teléfonos, cédulas, seguros ni datos clínicos. El JSON vive fuera del proyecto en Application Support y vence a las 24 horas. La protección se basa en minimización, validación, vencimiento y separación del flujo de IA; no debe describirse como cifrado.

Apps Script no ejecuta el script Python local. La integración actual sirve únicamente al prototipo local; producción requiere un backend aprobado o una instalación del servicio en cada equipo cliente.

## Referencias del proyecto

- `AGENTS.md`: reglas de implementación y privacidad.
- `bitacora_clinica_barrio_sano.md`: registro de la solicitud original.
- `entregables/Index.html`: memoria local preliminar del prototipo.
