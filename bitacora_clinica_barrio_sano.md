---
titulo: "Bitácora: Recepcionista virtual de Clínica Barrio Sano"
fecha_inicio: 2026-11-18
---

# Bitácora

## 2026-12-01 · Refuerzo y validación del hook de memoria

**Solicitud recibida:** crear/reforzar un hook que guarde el estado al cerrar el chat y mantenga la información protegida frente a la IA.

**Qué se hizo:** se creó `~/Library/Application Support/Clinica Barrio Sano/chat_memory_hook.py`, un receptor Python real fuera del proyecto. Sirve el chat local, valida los temas permitidos y guarda un JSON externo en `chat_memory_state.json` con permisos `600`. El cliente JavaScript envía solo categoría y checkpoint; el servidor genera la fecha y controla la expiración y generación.

**Qué se probó en Chrome local con el servicio Python activo:** una pregunta administrativa escribió el JSON fuera del proyecto al ocultar la pestaña; otro chat restauró el tema sin historial; después de un mensaje sensible, el JSON se borró y el siguiente chat empezó sin restaurarlo.

**Privacidad y límites:** no se guardaron transcripciones, datos personales ni contenido clínico. El JSON externo no está cifrado y vence a las 24 horas. No se esperó el TTL completo. Apps Script no ejecuta Python local; la integración actual es para el prototipo local y producción requiere un backend aprobado.

## 2026-12-01 · Continuación: conversaciones rectoras de aceptación

**Qué se ejecutó:** se abrió `entregables/Index.html` en Chrome local y se recorrieron las cuatro conversaciones del documento rector usando valores de formulario ficticios, no válidos y no persistentes: agenda («¿Hay cita el jueves en la mañana?»), preparación («¿Tengo que ir en ayunas?»), coordinación («¿Tienen parqueo techado?») y derivación humana («Me duele el pecho»).

**Resultado:** las cuatro rutas pasaron. La agenda muestra lunes a viernes con horarios seleccionables y no expone nombres; preparación deriva a coordinación sin instrucción ni fuente demo; parqueo deriva sin inventar información; el dolor en el pecho deriva a una persona y limpia el resumen local.

**Ajuste realizado:** la consulta de agenda ahora presenta la lista de horarios para los cinco días laborables, conforme a la matriz de aceptación.

**Límites:** no se conectaron CalendarApp ni fuentes reales, no se creó una cita y no se enviaron mensajes a coordinación. El navegador conectado no respondió, así que se verificó la interfaz local abierta en Chrome.

## 2026-11-30 · Continuación: corrección de la ruta de preparación

**Qué se revisó:** `ESTADO.md`, el documento rector, CLI-03, la matriz de aceptación y el prototipo.

**Qué se cambió:** se retiró la instrucción ficticia de ayuno y la cita a una fuente demo. Las consultas de preparación ahora derivan a coordinación mientras CLI-03 no esté aprobado. Se alineó el resultado esperado en `pruebas/aceptacion_demo.md` y el estado del bloque.

**Qué se validó:** el JavaScript extraído de `Index.html` pasó `node --check`. No se pudo ejecutar la conversación en navegador: el servicio de acceso al navegador informó que el host no está disponible. Por eso la fila de preparación y las cuatro conversaciones rectoras siguen pendientes de recorrido visual.

**Criterio de seguridad:** no se muestra ayuno ni otra preparación no aprobada; no se guardaron datos personales ni clínicos.

## 2026-11-30 · Solicitud: carpeta de ejemplos en XLSX, PDF y HTML

**Solicitud recibida:** crear la carpeta `base de dato` y guardar una lista de usuarios de ejemplo en formatos XLSX, PDF y HTML. Se aclaró que los nombres deben ser ficticios.

**Qué se hizo:** se creó `base de dato/` y el archivo `registro_ejemplo.xlsx` con 10 registros ficticios (`DEMO-001` a `DEMO-010`), sin datos clínicos ni identificadores personales reales.

**Estado de los formatos:** el XLSX contiene los 10 registros. El HTML aún muestra solo dos ejemplos y el PDF está vacío; la conversión intentada falló porque el entorno no dispone de una herramienta PDF accesible y Swift no pudo escribir en su caché. Por tanto, no se considera completa la lista en los tres formatos.

**Criterio de privacidad:** la carpeta indica que solo debe contener datos ficticios o anonimizados; no guardar nombres reales, cédulas, teléfonos ni resultados clínicos.

**Evidencia:** [registro_ejemplo.xlsx](base%20de%20dato/registro_ejemplo.xlsx), [registro_ejemplo.html](base%20de%20dato/registro_ejemplo.html), [registro_ejemplo.pdf](base%20de%20dato/registro_ejemplo.pdf), [LEEME.md](base%20de%20dato/LEEME.md).

## 2026-11-18 · Sesión 1: estructura del proyecto

**Qué se hizo:** se tomó como referencia la organización del ejemplo del Gimnasio Paso Firme y se creó la base documental equivalente para la clínica.

**Qué se verificó:** el encargo define cuatro rutas de aceptación: agenda, preparación, coordinación y persona.

**Qué falta:** los documentos operativos reales y la configuración del calendario.

## 2026-11-18 · Sesión 2: prototipo con datos simulados

**Qué se hizo:** se creó `entregables/Index.html` con una composición responsive, preguntas rápidas y datos ficticios para horarios, seguros y preparación. Se añadió `entregables/Code.gs` como punto de entrada para una futura Web App.

**Seguridad:** los mensajes con síntomas, urgencias, medicamentos, dosis, diagnósticos o resultados se derivan antes de cualquier respuesta automática. Los temas administrativos no documentados van a coordinación.

**Qué se comprobó:** el código no contiene claves, tokens ni datos personales; la agenda demo muestra únicamente horarios y la interfaz identifica los datos como simulados.

## 2026-11-23 · Sesión 3: arquitectura de trabajo

**Objetivo de la arquitectura:** transformar el prototipo en una Web App controlada para resolver consultas administrativas con fuentes aprobadas, consultar disponibilidad sin exponer eventos y derivar a una persona cualquier tema sensible, no aprobado o técnicamente fallido.

### Arquitectura por capas

```text
Persona usuaria
      │
      ▼
Interfaz de chat: HTML + CSS + JavaScript
      │
      ▼
Entrada Apps Script: normalización y validación
      │
      ▼
Filtro de seguridad
      ├── sensible ─────────► canal humano
      └── administrativo ──► router
                                  ├── agenda ─────► CalendarApp, solo lectura
                                  ├── fuente ─────► documentos aprobados
                                  ├── coordinación ► canal humano
                                  └── error ──────► respuesta segura + registro
```

### Componentes y responsabilidades

| Componente | Responsabilidad | Límite obligatorio |
|---|---|---|
| Interfaz | Recibir y mostrar mensajes | No consulta CalendarApp directamente |
| Normalizador | Validar y preparar la entrada | No conserva datos personales |
| Filtro de seguridad | Priorizar síntomas, urgencias, medicamentos, dosis, diagnósticos y resultados | Se ejecuta antes de fuentes y agenda |
| Router | Elegir una única ruta | No inventa respuestas |
| Fuentes | Entregar contenido administrativo aprobado | Rechaza fuentes pendientes o vencidas |
| Agenda | Calcular huecos libres | No lee ni devuelve títulos, asistentes o nombres |
| Coordinación | Derivar consultas a una persona | Usa solo el canal aprobado |
| Registro técnico | Guardar estado operativo mínimo | No guarda mensajes, síntomas ni identificadores |

### Flujo de una solicitud

1. La persona escribe una pregunta en la interfaz.
2. Apps Script valida longitud y formato sin solicitar información clínica ni identificadores.
3. El filtro de seguridad revisa primero si el mensaje requiere atención humana.
4. Si es sensible, se detiene el flujo automático y se deriva a una persona.
5. Si es administrativo, el router identifica agenda, fuente, coordinación o error.
6. La ruta de agenda devuelve únicamente fecha, hora y duración de huecos libres.
7. La ruta de fuente responde solo con un documento aprobado y su ID.
8. La ruta sin fuente, no permitida o fallida deriva a coordinación.
9. El registro técnico guarda fecha, ruta, estado, fuente opcional y error técnico.

### Orden de construcción

| Orden | Entregable | Evidencia de cierre |
|---|---|---|
| 1 | Validación del prototipo | Cuatro conversaciones ejecutadas |
| 2 | Registro de fuentes | Cada tema tiene fuente o derivación |
| 3 | Motor de rutas | Las rutas son deterministas y excluyentes |
| 4 | Registro técnico | No contiene datos clínicos ni personales |
| 5 | Agenda de prueba | Solo lectura y salida anonimizada |
| 6 | Integración Web App | Pruebas en móvil y escritorio |
| 7 | Piloto controlado | Aprobación, responsable y reversión definidos |

### Decisiones de implementación

- **Lenguajes:** HTML5, CSS3, JavaScript y Google Apps Script.
- **Plataforma:** Google Apps Script como backend y Web App como canal inicial.
- **Agenda:** CalendarApp con permiso de lectura; nunca se agenda, cambia ni cancela.
- **Fuentes:** documentos aprobados con ID, responsable, vigencia y alcance.
- **IA generativa:** no decide rutas ni recibe temas sensibles. Puede evaluarse después para redacción limitada de respuestas administrativas ya aprobadas.
- **Despliegue:** primero datos simulados, luego calendario de prueba y finalmente publicación controlada con una versión identificable.

### Riesgos que controlará la arquitectura

- Responder con información ficticia: se bloquea si no existe una fuente vigente.
- Exponer pacientes mediante la agenda: la salida se limita a huecos libres.
- Enviar síntomas a la IA: el filtro de seguridad precede a cualquier integración de IA.
- Guardar información sensible: el registro técnico excluye el mensaje y los datos clínicos.
- Publicar demasiado pronto: cada fase exige una evidencia y una aprobación antes de avanzar.

**Resultado de la sesión:** queda definida una arquitectura de ocho componentes, siete entregables ordenados y un flujo de derivación que conserva las reglas de privacidad y seguridad del proyecto.

## 2026-11-23 · Sesión 4: auditoría general

**Qué se hizo:** se revisaron la documentación, el prototipo web, la plantilla de Apps Script, las fuentes, las pruebas y la preparación para despliegue.

**Hallazgos principales:** el proyecto sigue en estado de prototipo; CalendarApp, las fuentes reales, el canal humano y el registro técnico no están conectados. La interfaz inserta texto de la persona con `innerHTML` sin escape y la demo responde preparación y seguros ficticios aunque esas fuentes estén pendientes.

**Criterio de seguridad aplicado:** los hallazgos se clasificaron por severidad y se separaron los riesgos confirmados de las configuraciones aún no verificables. No se conectaron cuentas, calendarios ni datos reales.

**Evidencia:** [AUDITORIA_GENERAL.md](AUDITORIA_GENERAL.md).

## 2026-11-24 · Sesión 5: descripción trazable de instrucciones

**Solicitud recibida:** crear en los archivos un documento llamado `descripcion` con un mapa conceptual de los comandos, prompts y solicitudes de documentos utilizados para crear el chatbot, y registrar la solicitud en esta bitácora.

**Qué se hizo:** se creó `descripcion.md` con el inventario de instrucciones y solicitudes comprobables en el repositorio, sus fuentes, propósito, resultado esperado y relación con la construcción del chatbot. Se indicó expresamente que no se reconstruyen prompts históricos que no estén guardados.

**Qué se verificó:** el documento contiene un mapa conceptual, una tabla de trazabilidad y criterios de aceptación; no contiene claves, tokens, datos personales, nombres de pacientes ni resultados clínicos.

**Evidencia:** [descripcion.md](descripcion.md).

## 2026-11-25 · Sesión 6: ampliación del análisis CLI-03

**Solicitud recibida:** agregar más detalles al análisis del documento `Atlas/documentos/CLI-03_preparacion_analisis.md`.

**Qué se hizo:** se amplió CLI-03 con el flujo de decisión, los campos pendientes de la ficha oficial, el comportamiento mientras la fuente no esté aprobada, el análisis de riesgos, la matriz de rutas, las pruebas de aceptación y los criterios de salida.

**Criterio aplicado:** no se agregaron instrucciones médicas ni se convirtió la fuente pendiente en una fuente aprobada. Se mantuvo la derivación a coordinación como comportamiento obligatorio hasta contar con aprobación de la clínica.

**Evidencia:** [CLI-03_preparacion_analisis.md](Atlas/documentos/CLI-03_preparacion_analisis.md).

## 2026-11-25 · Sesión 7: mapa de flujo del desarrollo

**Solicitud recibida:** crear en la carpeta `Atlas/documentos` un mapa de flujo paso por paso que explique cómo se desarrolló el chatbot.

**Qué se hizo:** se creó `Atlas/documentos/mapa_flujo_desarrollo.md` con el flujo general, las etapas completadas, las etapas planificadas, las decisiones de seguridad, las evidencias, las puertas de salida y el estado actual del proyecto.

**Criterio aplicado:** el mapa distingue el prototipo con datos simulados de las integraciones todavía pendientes y no marca como terminado ningún componente sin evidencia de aceptación.

**Evidencia:** [mapa_flujo_desarrollo.md](Atlas/documentos/mapa_flujo_desarrollo.md).

## 2026-11-25 · Sesión 8: horario de atención de la agenda

**Solicitud recibida:** mejorar las respuestas del chat para que la agenda atienda de lunes a viernes y comunique que sábado y domingo no son días laborables.

**Qué se hizo:** se actualizó el prototipo para reconocer los días de la semana, ofrecer espacios simulados solo para días laborables y responder claramente que sábado y domingo no hay servicio. Se añadió un caso de aceptación específico para fin de semana.

**Criterio aplicado:** la regla se implementó únicamente en la demo; la agenda real seguirá pendiente de configuración de CalendarApp y de la definición oficial de horario de la clínica.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 9: número y lista de derivación de emergencia

**Solicitud recibida:** usar el número ficticio `+123456` para emergencias y crear una lista de especialistas para dirigir la solicitud del usuario.

**Qué se hizo:** se creó [CLI-05_especialistas.md](Atlas/documentos/CLI-05_especialistas.md) con áreas de derivación de demostración y se actualizó el prototipo para mostrar el número ficticio en solicitudes de sábado o domingo, junto con el área sugerida y la aclaración de que la comunicación real aún no está conectada.

**Criterio aplicado:** no se inventaron nombres de médicos ni se afirmó que una solicitud fue enviada realmente. El número permanece marcado como ficticio y la lista queda pendiente de aprobación clínica y de un canal humano autorizado.

**Evidencia:** [Index.html](entregables/Index.html), [fuentes.md](Atlas/Fuentes/fuentes.md), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 10: ampliación de especialistas médicos

**Solicitud recibida:** agregar una lista más amplia de especialistas médicos.

**Qué se hizo:** se amplió CLI-05 y el catálogo del prototipo con Dermatología, Neurología, Traumatología y ortopedia, Endocrinología, Gastroenterología, Urología, Oftalmología y Otorrinolaringología, además de las áreas ya existentes.

**Criterio aplicado:** las especialidades se presentan como áreas de derivación de demostración; no se inventaron nombres de médicos, diagnósticos, disponibilidad ni tratamientos. Todas quedan pendientes de aprobación clínica.

**Evidencia:** [CLI-05_especialistas.md](Atlas/documentos/CLI-05_especialistas.md), [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 11: seguros médicos y pago directo

**Solicitud recibida:** actualizar la lista de seguros médicos utilizados en República Dominicana y dejar una opción de pago directo para personas sin seguro médico.

**Qué se hizo:** se reemplazaron los nombres ficticios de la demo por SeNaSa, ARS Universal, ARS Reservas y ARS Futuro, tomando como referencia fichas públicas de SISALRIL. Se agregó la opción “Pago directo (sin seguro médico)” y una respuesta que deriva a coordinación para confirmar costos y condiciones sin mostrar tarifas inventadas.

**Criterio aplicado:** la lista queda como referencia pública y pendiente de aprobación de la clínica; no se afirma que la clínica acepte esas ARS ni que un plan cubra un servicio específico.

**Evidencia:** [CLI-02_seguros_medicos.md](Atlas/documentos/CLI-02_seguros_medicos.md), [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 12: horario de atención

**Solicitud recibida:** agregar horarios de 8:00 a. m. a 6:00 p. m.

**Qué se hizo:** se agregó el horario de referencia de lunes a viernes, de 8:00 a. m. a 6:00 p. m., en la respuesta de agenda del prototipo. También se creó [CLI-01_horarios_atencion.md](Atlas/documentos/CLI-01_horarios_atencion.md) y se añadió una prueba específica.

**Criterio aplicado:** sábado y domingo continúan identificados como días no laborables; el horario queda marcado como demo pendiente de aprobación antes de conectar la agenda real.

**Evidencia:** [CLI-01_horarios_atencion.md](Atlas/documentos/CLI-01_horarios_atencion.md), [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 13: pausa de mediodía en la agenda

**Solicitud recibida:** evitar agendar de 12:00 del mediodía a 1:00 p. m.

**Qué se hizo:** se agregó el intervalo de 12:00 p. m. a 1:00 p. m. como período no disponible en la agenda de demostración. Las consultas que mencionen mediodía, 12:00 o 12:30 reciben una respuesta de pausa y no muestran espacios para ese intervalo.

**Criterio aplicado:** el bloqueo se implementó como regla de disponibilidad simulada; no se crean ni modifican eventos en CalendarApp.

**Evidencia:** [CLI-01_horarios_atencion.md](Atlas/documentos/CLI-01_horarios_atencion.md), [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 14: entrada libre de texto

**Solicitud recibida:** aceptar texto escrito por la persona y quitar las preguntas predeterminadas.

**Qué se hizo:** se retiraron los botones de preguntas rápidas y sus estilos y eventos asociados. Se conservó el campo de texto, su etiqueta accesible, el envío mediante formulario y la respuesta al presionar el botón de enviar.

**Criterio aplicado:** el chat queda abierto a preguntas escritas libremente; no se agregaron controles que sugieran preguntas específicas.

**Evidencia:** [Index.html](entregables/Index.html).

## 2026-11-25 · Sesión 15: selección de horario sin agendamiento automático

**Solicitud recibida:** permitir que la persona escriba el horario que desea, reciba una lista de disponibilidad y que el asistente agende el horario seleccionado.

**Qué se hizo:** se agregó reconocimiento de horarios escritos como 8:00, 9:30 y 11:00 para informar si aparecen libres en la demo. La confirmación de un horario se deriva a coordinación.

**Criterio aplicado:** no se implementa la creación de citas porque las reglas del proyecto establecen que CalendarApp solo se consulta; el chat no agenda, modifica ni cancela eventos.

**Evidencia:** [Index.html](entregables/Index.html), [CLI-01_horarios_atencion.md](Atlas/documentos/CLI-01_horarios_atencion.md), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 16: horario específico del lunes

**Solicitud recibida:** crear un horario disponible para el lunes de 8:00 a. m. a 4:00 p. m.

**Qué se hizo:** se agregó un horario específico para lunes de 8:00 a. m. a 4:00 p. m. en la respuesta de agenda. Martes a viernes conservan el horario general de 8:00 a. m. a 6:00 p. m.; la pausa de 12:00 p. m. a 1:00 p. m. sigue bloqueada.

**Criterio aplicado:** el horario se agregó como disponibilidad simulada y no crea ni modifica citas en CalendarApp.

**Evidencia:** [CLI-01_horarios_atencion.md](Atlas/documentos/CLI-01_horarios_atencion.md), [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 17: selección de horarios mediante clic

**Solicitud recibida:** permitir que el cliente solo seleccione los horarios disponibles con un clic, de lunes a viernes y dentro del horario permitido.

**Qué se hizo:** los espacios de agenda ahora se muestran como botones accesibles. Al hacer clic, el chat registra la selección y deriva la confirmación a coordinación. Se eliminó la selección de horarios escritos como mecanismo de agenda.

**Criterio aplicado:** el clic no crea ni modifica eventos; CalendarApp continúa siendo de solo lectura y la confirmación queda en manos de coordinación.

**Evidencia:** [Index.html](entregables/Index.html), [CLI-01_horarios_atencion.md](Atlas/documentos/CLI-01_horarios_atencion.md), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 18: mensaje de bienvenida simplificado

**Solicitud recibida:** actualizar el mensaje de bienvenida para usar solo «Hola», el nombre de la asistente y el horario disponible.

**Qué se hizo:** se reemplazó el mensaje inicial por una presentación breve de Pamela Andersón Pérez y el horario de atención vigente en la demo.

**Criterio aplicado:** el mensaje inicial ya no incluye preguntas, explicación de servicios ni instrucciones adicionales.

**Evidencia:** [Index.html](entregables/Index.html).

## 2026-11-25 · Sesión 19: bienvenida en dos mensajes

**Solicitud recibida:** generar dos chats iniciales: uno saludando y otro mostrando el horario.

**Qué se hizo:** se separó la bienvenida en dos mensajes consecutivos del asistente: el primero saluda y presenta a Pamela Andersón Pérez; el segundo muestra exclusivamente el horario disponible.

**Criterio aplicado:** se conservaron los horarios aprobados para la demo, la pausa del mediodía y el cierre de sábado y domingo.

**Evidencia:** [Index.html](entregables/Index.html).

## 2026-11-25 · Sesión 20: ocultar horarios no disponibles

**Solicitud recibida:** no mencionar al usuario los horarios no disponibles ni los días no laborables.

**Qué se hizo:** se retiró la pausa del mensaje de bienvenida y se cambió la respuesta para consultas del intervalo bloqueado por una indicación general de seleccionar un horario visible. También se eliminó de los mensajes visibles la mención explícita de sábado y domingo; cuando se solicita una fecha no disponible, el chat responde de forma general.

**Criterio aplicado:** las restricciones de disponibilidad permanecen en la lógica interna, pero no se revelan intervalos ni días no disponibles en los mensajes visibles del chat.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 21: selección directa de horarios disponibles

**Solicitud recibida:** ofrecer una opción para seleccionar los horarios disponibles.

**Qué se hizo:** se incorporaron los horarios disponibles como botones visibles desde el mensaje inicial. Al hacer clic, el chat registra la selección y deriva la confirmación a coordinación.

**Criterio aplicado:** los botones solo permiten seleccionar una opción de demostración; no crean, modifican ni cancelan citas.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 22: días incluidos en la selección

**Solicitud recibida:** agregar los días al horario que se puede seleccionar.

**Qué se hizo:** la lista de botones ahora se agrupa por lunes, martes, miércoles, jueves y viernes. Cada botón conserva el día y la hora en sus datos para registrar la selección completa.

**Criterio aplicado:** la persona selecciona un día y horario visible mediante clic; no se muestran días no disponibles ni se crea una cita automáticamente.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 23: selección de especialista después del horario

**Solicitud recibida:** después de seleccionar el día y la hora, ofrecer la selección del especialista.

**Qué se hizo:** al elegir un horario, el chat muestra los especialistas disponibles como botones. Al elegir un especialista, registra la solicitud completa y la deriva a coordinación.

**Criterio aplicado:** la selección de especialista ocurre después del día y la hora; el flujo no agenda, reserva ni confirma citas automáticamente.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 24: especialista antes del horario

**Solicitud recibida:** cambiar el flujo para seleccionar primero el especialista y después el horario.

**Qué se hizo:** el mensaje inicial ahora muestra primero los especialistas. Después de seleccionar uno, aparecen los días y horarios disponibles; la selección final conserva especialista, día y hora.

**Criterio aplicado:** el orden visible es especialista → día y hora → coordinación. El chat no agenda, reserva ni confirma citas automáticamente.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 25: título para seleccionar especialista

**Solicitud recibida:** usar el título «Seleccione el especialista que desea agendar».

**Qué se hizo:** se actualizó el mensaje inicial que precede a la lista de especialistas.

**Criterio aplicado:** el título orienta la primera acción del usuario sin cambiar el orden del flujo ni crear una cita automáticamente.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 26: doctores ficticios por especialidad

**Solicitud recibida:** generar tres doctores por especialidad con nombres inventados y el prefijo «Dr.».

**Qué se hizo:** se agregaron tres nombres ficticios por cada especialidad de la demo y se muestran junto a las áreas médicas en la lista de selección.

**Criterio aplicado:** los nombres están identificados como ficticios y no representan médicos reales ni una disponibilidad confirmada.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md), [CLI-05_especialistas.md](Atlas/documentos/CLI-05_especialistas.md).

## 2026-11-25 · Sesión 27: doctores filtrados por especialidad

**Solicitud recibida:** después de seleccionar una especialidad, mostrar la lista de doctores de esa área.

**Qué se hizo:** se cambió el flujo para mostrar primero las especialidades, luego únicamente los tres doctores asociados al área seleccionada y finalmente los días y horarios disponibles.

**Criterio aplicado:** la lista de doctores queda filtrada por especialidad y la selección completa conserva especialidad, doctor, día y hora; no se crea una cita automáticamente.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 28: confirmación de solicitud de cita

**Solicitud recibida:** agregar un botón para confirmar la cita y mostrar un mensaje posterior.

**Qué se hizo:** después de elegir especialidad, doctor, día y hora, se agregó el botón «Confirmar cita (demo)». Al pulsarlo, el chat registra la solicitud completa y la envía a coordinación.

**Criterio aplicado:** el mensaje aclara que la solicitud queda pendiente de confirmación humana; no se crea ni se confirma una cita real porque la agenda del proyecto es de solo lectura.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 29: instrucciones posteriores a la solicitud

**Solicitud recibida:** modificar el mensaje posterior para indicar que la persona debe llegar a la hora acordada y que una llegada tardía puede mover el horario.

**Qué se hizo:** se agregó la indicación de llegar a la hora confirmada y una advertencia de que una llegada tardía puede reorganizarse según la disponibilidad y la última cita agendada, sujeto a confirmación de coordinación.

**Criterio aplicado:** el mensaje mantiene que el chat no crea ni confirma citas reales y presenta la reorganización como una condición pendiente de aprobación administrativa.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 30: mensaje de cita registrada

**Solicitud recibida:** después de seleccionar y confirmar la cita, mostrar un mensaje que diga «cita registrada».

**Qué se hizo:** el mensaje posterior ahora inicia con «Cita registrada en la demo» e incluye los datos seleccionados y el estado pendiente de confirmación humana.

**Criterio aplicado:** se muestra la frase solicitada sin afirmar que exista una cita real creada por el chat.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 31: simplificación del mensaje de confirmación

**Solicitud recibida:** eliminar el mensaje largo posterior al registro de la cita.

**Qué se hizo:** se reemplazó por el mensaje breve «Cita registrada en la demo.» y se retiraron los detalles adicionales.

**Criterio aplicado:** la conversación confirma únicamente el estado de demostración, sin mostrar nuevamente datos de especialidad, doctor, día u hora.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 32: tema superior de especialista

**Solicitud recibida:** quitar «Preparación» de los botones o temas superiores y colocar «Especialista».

**Qué se hizo:** se reemplazó la etiqueta «Preparación» por «Especialista» en el panel superior del prototipo.

**Criterio aplicado:** el panel refleja el flujo actual de selección de especialidad, doctor y horario.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 33: eliminación de botones

**Solicitud recibida:** quitar todos los botones.

**Qué se hizo:** se eliminaron los botones de selección, confirmación y envío. Las especialidades, doctores y horarios ahora se muestran como información de texto, y el formulario se envía con Enter.

**Criterio aplicado:** el HTML no contiene elementos `<button>` y el chat conserva el campo de texto para continuar la conversación.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 34: ajuste de botones superiores

**Solicitud recibida:** conservar los botones funcionales y quitar únicamente los botones superiores de horarios, seguros y especialista.

**Qué se hizo:** se restauraron los botones funcionales del flujo de selección y se eliminó el bloque superior de temas.

**Criterio aplicado:** la selección de especialidad, doctor, día, hora y confirmación continúa disponible mediante botones; los temas superiores ya no aparecen.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 35: mensaje breve de agradecimiento

**Solicitud recibida:** cambiar «Cita registrada en la demo.» por «Cita registrada. Gracias».

**Qué se hizo:** se actualizó el mensaje posterior a la confirmación a «Cita registrada. Gracias.»

**Criterio aplicado:** el mensaje conserva una confirmación breve sin mostrar detalles adicionales.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 36: selección desplegable de especialista

**Solicitud recibida:** modificar la apariencia de la selección para mostrar solo el título y ocultar las especialidades dentro del control de selección.

**Qué se hizo:** se reemplazó la lista visible inicial por un control desplegable con las especialidades ocultas hasta abrirlo. Al seleccionar un área, se muestran los doctores correspondientes.

**Criterio aplicado:** el título y el control quedan visibles; la especialidad elegida se conserva en el flujo y no se muestran los doctores antes de seleccionar un área.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 37: datos antes de mostrar opciones

**Solicitud recibida:** pedir nombre completo, teléfono y cédula después del saludo y antes de generar opciones.

**Qué se hizo:** se agregó una etapa secuencial que solicita los tres datos antes de mostrar la selección de especialista. Los valores no se repiten en mensajes ni se guardan en archivos; se limpian al completar la etapa.

**Criterio aplicado:** las opciones permanecen ocultas hasta recibir los tres campos y las pruebas no contienen nombres, teléfonos ni cédulas reales.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 38: mensaje para solicitar nombre

**Solicitud recibida:** cambiar el mensaje inicial por «Para agendar, dame tu nombre completo».

**Qué se hizo:** se actualizó el primer mensaje después del saludo.

**Criterio aplicado:** el flujo continúa solicitando nombre, teléfono y cédula antes de mostrar las opciones.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md).

## 2026-11-25 · Sesión 39: seguro médico después del horario

**Solicitud recibida:** después de seleccionar el horario, solicitar seguro médico y número de seguro.

**Qué se hizo:** se agregó la selección de seguro médico, incluida la opción de pago directo, seguida por la solicitud del número de seguro antes de mostrar la confirmación.

**Criterio aplicado:** el número se maneja solo temporalmente, no se repite en el chat ni se registra en archivos o pruebas.

**Evidencia:** [Index.html](entregables/Index.html), [aceptacion_demo.md](pruebas/aceptacion_demo.md), [CLI-02_seguros_medicos.md](Atlas/documentos/CLI-02_seguros_medicos.md).

## 2026-11-26 · Sesión 40: solicitud de memoria protegida en JSON

**Solicitud recibida:** desarrollar un hook en formato JSON para guardar automáticamente el contexto al cerrar el chat o tras un periodo de inactividad, de modo que un chat nuevo pueda retomar el punto anterior y reducir los tokens usados para recordar el contexto. La IA no debe modificar ese resumen.

**Estado:** pendiente de adaptar. La versión actual en `entregables/Index.html` guarda localmente una etiqueta administrativa permitida mediante JavaScript; no implementa un hook JSON ni una integración con IA. El proyecto no tiene todavía una interfaz de modelo conectada donde registrar un hook de este tipo.

**Criterios para resolver la solicitud:** el resumen debe ser estructurado y tratarse como dato determinista fuera de la generación de la IA; no guardar transcripción, datos personales ni contenido clínico; cargar el resumen al iniciar una conversación nueva y limitar su vigencia.

**Evidencia relacionada:** [Index.html](entregables/Index.html), [LEEME.md](entregables/LEEME.md).

## 2026-11-27 · Sesión 41: hook JSON local para retomar conversación

**Qué se hizo:** se implementó `ChatMemoryHook` en `entregables/Index.html`. Guarda un objeto JSON con versión, tema administrativo de una lista cerrada, checkpoint fijo y fecha. Se dispara tras dos minutos de inactividad y al ocultar o cerrar la página. Un chat nuevo carga el tema guardado y permite continuar sin repetir el formulario inicial.

**Privacidad:** el hook no guarda mensajes ni datos personales o clínicos. Si detecta un tema que requiere atención humana, elimina el resumen y cancela el guardado pendiente. El hook queda en JavaScript determinista, fuera de la generación de IA; el prototipo no tiene modelo conectado.

**Validación realizada:** el script de `Index.html` pasó la comprobación sintáctica de JavaScript. La ejecución del ciclo en navegador (inactividad, cierre, expiración, restauración y borrado por tema sensible) sigue pendiente.

**Evidencia:** [Index.html](entregables/Index.html), [solicitud_memoria_json_protegida.md](solicitud_memoria_json_protegida.md), [aceptacion_demo.md](pruebas/aceptacion_demo.md).
