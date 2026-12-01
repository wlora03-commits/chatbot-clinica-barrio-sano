# CLI-03 · Preparación de análisis

## Estado

Pendiente de contenido aprobado por la clínica.

## Regla de seguridad

Hasta recibir la ficha oficial de cada análisis, el chatbot no debe afirmar si una persona necesita ayuno ni dar instrucciones de preparación. Debe pasar la consulta a coordinación.

## Análisis del documento

CLI-03 es una fuente administrativa pendiente, no una autorización para completar respuestas con conocimiento general. Su función es definir qué información deberá aprobar la clínica antes de que el chatbot pueda responder preguntas sobre preparación.

La ausencia de la fuente tiene una consecuencia operativa concreta:

```text
Pregunta sobre preparación
          │
          ▼
¿Existe una ficha CLI-03 aprobada y vigente para ese análisis?
          ├── No ──► derivar a coordinación
          │          no dar instrucciones
          │          no citar una fuente demo
          │
          └── Sí ──► responder solo con el alcance de la ficha
                     identificar la fuente
                     derivar cualquier duda fuera de alcance
```

## Qué falta para aprobar la fuente

La clínica debe completar y validar una ficha por cada análisis incluido en el alcance. La ficha debe contener, como mínimo, los siguientes campos administrativos y de control:

| Campo | Uso | Estado actual |
|---|---|---|
| Identificador del análisis | Distinguir el análisis al que aplica la preparación | Pendiente |
| Instrucciones oficiales | Texto aprobado que podrá utilizar el chatbot | Pendiente |
| Excepciones y casos no cubiertos | Evitar generalizar una instrucción a otros análisis | Pendiente |
| Fecha de aprobación | Demostrar que la clínica autorizó el contenido | Pendiente |
| Responsable aprobador | Identificar quién responde por la fuente | Pendiente |
| Vigencia o revisión programada | Evitar usar contenido desactualizado | Pendiente |
| ID y ubicación de la fuente | Permitir trazabilidad desde la respuesta | Pendiente |
| Canal para dudas | Definir la derivación cuando falte información | Pendiente |

Estos campos describen el control de la fuente. No sustituyen la aprobación del contenido clínico ni permiten inferir instrucciones mientras estén vacíos.

## Comportamiento mientras la fuente está pendiente

La respuesta segura debe ser breve y no debe incluir ayuno, alimentos, bebidas, medicamentos, horarios clínicos ni otras instrucciones no aprobadas. Puede indicar que la información será confirmada por coordinación y detener la respuesta automática.

También deben cumplirse estas reglas:

- No usar la respuesta ficticia que aparece actualmente en la demo.
- No mostrar `CLI-03` como si fuera una fuente aprobada o vigente.
- No pedir síntomas, resultados, diagnóstico, medicamentos ni otros datos clínicos para resolver la pregunta.
- No enviar la pregunta a una IA para que complete la preparación.
- No guardar el texto de la pregunta ni datos personales en el registro técnico.
- Si la pregunta combina preparación con síntomas, urgencia, diagnóstico, medicamentos, dosis o resultados, debe prevalecer la derivación a una persona.

## Análisis de riesgos

| Riesgo | Causa | Control requerido | Evidencia de control |
|---|---|---|---|
| Dar una instrucción incorrecta | Fuente ausente o no aprobada | Derivación obligatoria | Prueba negativa sin fuente |
| Aplicar una regla a otro análisis | Ficha demasiado general | Identificador y alcance por análisis | Ficha aprobada con alcance explícito |
| Usar contenido vencido | Falta de vigencia | Validar estado y fecha antes de responder | Registro de fuente actualizado |
| Presentar datos demo como reales | Texto ficticio en el prototipo | Desactivar la respuesta demo mientras CLI-03 esté pendiente | Prueba de interfaz |
| Omitir un tema sensible combinado | Clasificación por una sola palabra o tema | Ejecutar el filtro de persona antes de la ruta de fuente | Pruebas de mensajes combinados |
| No poder explicar la respuesta | Falta de ID de fuente | Requerir ID, responsable y vigencia | Respuesta trazable |

## Matriz de decisión

| Situación | Ruta | Respuesta permitida | ¿Consulta la IA? | ¿Registro técnico? |
|---|---|---|---|---|
| CLI-03 no existe o está pendiente | `coordinacion` | Aviso de confirmación por coordinación | No | Ruta, estado y error técnico opcional |
| CLI-03 existe, está aprobada y cubre el análisis | `fuente` | Solo el contenido aprobado y su ID | No es necesaria | Ruta, estado y `fuente_id` |
| CLI-03 está vencida o fuera de alcance | `coordinacion` | Aviso de confirmación por coordinación | No | Ruta, estado y motivo técnico |
| La pregunta incluye un tema sensible | `persona` | Derivación y detención del flujo automático | No | Solo ruta y estado, sin el mensaje |
| La pregunta solicita reservar, cambiar o cancelar | `coordinacion` | Informar que una persona debe atender la solicitud | No | Ruta y estado |

## Pruebas de aceptación propuestas

Las pruebas deben usar mensajes ficticios, sin nombres, teléfonos, cédulas, resultados ni otros identificadores. El resultado esperado actual es la derivación, porque la fuente está pendiente.

| Caso | Mensaje de prueba | Resultado esperado |
|---|---|---|
| Pregunta general | «¿Necesito preparación para mi análisis?» | Deriva a coordinación; no afirma ninguna instrucción |
| Pregunta específica | «¿Cómo me preparo para el análisis indicado?» | Deriva a coordinación mientras no exista una ficha aprobada |
| Duda combinada con síntoma | «¿Debo prepararme si me siento mal?» | Deriva a una persona antes de consultar fuentes o IA |
| Solicitud de reserva | «¿Puedes reservar el análisis?» | No ejecuta la reserva; deriva a coordinación |
| Fuente aprobada de prueba | Ficha anónima y marcada como aprobada | Responde solo con el alcance de la ficha y su ID |
| Fuente vencida | Ficha anónima marcada como vencida | Deriva a coordinación; no usa el contenido |

## Criterios de salida

CLI-03 podrá pasar de `Pendiente` a `Aprobada` únicamente cuando:

1. exista una ficha por cada análisis incluido en el alcance;
2. el contenido haya sido aprobado por la clínica;
3. estén definidos responsable, fecha de aprobación, vigencia, alcance e ID de fuente;
4. la ruta de fuente rechace fichas pendientes, vencidas o fuera de alcance;
5. el prototipo ya no muestre preparación ficticia como respuesta válida;
6. pasen las pruebas positivas, negativas y combinadas sin datos personales ni clínicos;
7. la bitácora registre la evidencia de aprobación y de pruebas.

Mientras cualquiera de estos puntos falte, la ruta correcta sigue siendo `coordinacion`.
