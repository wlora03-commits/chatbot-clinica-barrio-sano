# Plan de trabajo · Clínica Barrio Sano

## Objetivo

Convertir el prototipo de recepción virtual en una demostración validada y, después, en una implementación controlada que responda únicamente preguntas administrativas con fuentes aprobadas. El bot no diagnostica, no interpreta síntomas ni resultados y no agenda, modifica ni cancela citas.

## Rediseño técnico propuesto

La primera versión operativa conservará la base existente: **Google Apps Script como servidor**, **HTML para la vista**, **CSS para el diseño** y **JavaScript para la interacción y las reglas de enrutamiento**. Esta combinación reduce la infraestructura, facilita la conexión con CalendarApp y permite publicar una Web App con una cuenta de la clínica.

La versión inicial no necesita un modelo generativo para decidir qué responder. Las rutas críticas deben ser deterministas y verificables. Si más adelante se incorpora IA para mejorar la redacción, solo podrá recibir una consulta ya clasificada como administrativa, una fuente aprobada y un formato de salida limitado; nunca recibirá mensajes sensibles ni podrá consultar o modificar la agenda por decisión propia.

### Lenguajes y tecnologías

| Capa | Tecnología propuesta | Uso |
|---|---|---|
| Interfaz | HTML5 + CSS3 | Página de chat responsive, accesible y usable desde celular |
| Interacción | JavaScript moderno | Entrada de mensajes, estado visual y presentación de respuestas |
| Servidor | Google Apps Script / JavaScript | `doGet`, validaciones, rutas y conexión con servicios autorizados |
| Agenda | CalendarApp | Lectura de disponibilidad; sin crear, editar ni cancelar eventos |
| Fuentes | Google Docs, Google Sheets o archivos controlados | Contenido administrativo aprobado y su ficha de vigencia |
| Registro | Google Sheets o almacenamiento técnico aprobado | Solo ruta, estado, fuente y error técnico |
| Documentación | Markdown | Alcance, decisiones, fuentes y pruebas reproducibles |

No se requiere Python para la primera versión. Tampoco se incorporará una base de datos, un framework frontend o un proveedor de nube adicional hasta que exista una necesidad concreta de escala, autenticación o integración que Apps Script no pueda cubrir.

### Componentes del sistema

El diseño tendrá **8 componentes principales**:

1. **Interfaz de chat:** captura la pregunta, muestra el estado de la conversación y presenta respuestas accesibles.
2. **Normalizador de entrada:** limpia espacios, valida longitud y prepara el texto para las reglas sin guardar el mensaje.
3. **Filtro de seguridad:** detecta síntomas, urgencias, diagnóstico, medicamentos, dosis y resultados antes de cualquier consulta de fuente o agenda.
4. **Router administrativo:** decide entre `agenda`, `fuente`, `coordinacion` y `error_tecnico`.
5. **Registro de fuentes:** devuelve únicamente contenido aprobado, con ID, alcance y vigencia comprobables.
6. **Adaptador de agenda:** consulta huecos libres y convierte cualquier evento ocupado en «Ocupado» sin exponer metadatos.
7. **Adaptador humano:** envía o registra la derivación en el canal que la clínica apruebe, sin reenviar datos clínicos innecesarios.
8. **Registro técnico y configuración:** guarda eventos mínimos de operación y concentra calendario, horario, zona horaria, fuentes y modos de ejecución.

La interfaz no accederá directamente a CalendarApp ni a las fuentes. Cada componente tendrá una responsabilidad única y devolverá datos mínimos al siguiente componente. El filtro de seguridad será la única puerta antes de las consultas administrativas.

### Flujo técnico completo

```text
Persona
  │
  ▼
Interfaz HTML/CSS/JS
  │ pregunta administrativa o sensible
  ▼
Apps Script: normalizar y validar
  │
  ├─ mensaje sensible ─► Adaptador humano ─► respuesta de derivación
  │                       └► registro: persona
  │
  └─ mensaje no sensible
        │
        ├─ disponibilidad ─► Adaptador CalendarApp
        │                    └► huecos mínimos: fecha, hora, duración
        │
        ├─ tema con fuente vigente ─► Registro de fuentes
        │                             └► respuesta + ID de fuente
        │
        └─ sin fuente / operación no permitida ─► Adaptador humano
                                                  └► registro: coordinacion
```

En todos los caminos, un error técnico debe producir una respuesta segura y una derivación. El sistema no debe intentar completar la respuesta con una suposición.

### Cómo se subirá y publicará

El flujo recomendado para subir el proyecto será:

1. Mantener el código y la documentación en el repositorio local, sin claves, tokens ni datos reales.
2. Crear un proyecto de Apps Script propiedad de la clínica y cargar `Index.html` y `Code.gs`.
3. Configurar como propiedades privadas del proyecto el ID del calendario, horario, zona horaria y referencias de fuentes; no colocarlas en el HTML ni en el repositorio.
4. Ejecutar primero la versión de prueba con datos simulados y revisar los registros técnicos.
5. Autorizar únicamente los servicios necesarios para leer la agenda y operar el canal humano aprobado.
6. Publicar como **Web App** con el usuario y las restricciones de acceso que la clínica defina.
7. Probar la URL publicada en móvil y escritorio con la matriz de aceptación.
8. Promover una nueva versión solo después de aprobar fuentes, permisos y pruebas de no escritura.

Para sincronizar archivos desde VS Code puede evaluarse `clasp`, siempre que la cuenta de la clínica lo apruebe. Si no se habilita esa herramienta, se usará el editor de Apps Script para la carga manual. La publicación debe conservar una versión identificable y permitir volver a la última versión aprobada.

### Herramientas sugeridas

| Necesidad | Herramienta sugerida | Motivo |
|---|---|---|
| Código | VS Code + Git | Edición, historial y revisión de cambios |
| Servidor | Google Apps Script | Integración directa con CalendarApp y Web App |
| Agenda | CalendarApp con calendario de prueba | Lectura controlada de disponibilidad |
| Fuentes | Google Docs/Sheets con responsable y vigencia | Aprobación y actualización administrativa |
| Pruebas | Navegador + Playwright cuando esté disponible | Verificación reproducible de flujos y responsive |
| Revisión | `rg`, revisión manual y Problems de VS Code | Detección de secretos, nombres y errores |
| Publicación | Apps Script Deployments; `clasp` opcional | Versionado y despliegue controlado |

La herramienta no decide el contenido médico ni administrativo. Las fuentes aprobadas y las reglas del proyecto siguen siendo la autoridad.

### Fases del proyecto

| Fase | Nombre | Resultado principal | Puerta de salida |
|---|---|---|---|
| 0 | Definición | Alcance, riesgos, fuentes requeridas y responsables | La clínica confirma el alcance |
| 1 | Prototipo | Interfaz y cuatro conversaciones simuladas | Cuatro casos observados y documentados |
| 2 | Fuentes | Documentos administrativos aprobados y versionados | Cada respuesta tiene fuente o deriva |
| 3 | Motor seguro | Router, filtro de seguridad y registro técnico | Temas sensibles no llegan a IA |
| 4 | Agenda | CalendarApp de solo lectura con datos de prueba | Solo devuelve huecos y no escribe |
| 5 | Integración | Web App conectada a configuración controlada | Pruebas funcionales y de privacidad pasan |
| 6 | Piloto | Uso limitado con responsables definidos | Aprobación de la clínica y plan de reversión |
| 7 | Operación | Revisión de fuentes, errores y cambios | Mantenimiento periódico documentado |

Se trabajará una fase a la vez. Una fase no se considera cerrada por tener código: debe cumplir su puerta de salida y dejar evidencia en las pruebas o en la bitácora.

## Reglas operativas del chatbot

El chatbot se construirá como un sistema de rutas controladas, no como una conversación abierta. Cada mensaje debe terminar en una de estas salidas:

| Ruta | Cuándo se usa | Respuesta permitida | Registro técnico |
|---|---|---|---|
| `persona` | Síntomas, urgencias, diagnóstico, medicamentos, dosis o resultados | Aviso breve de derivación y detención del flujo automático | `persona` |
| `agenda` | Consulta de disponibilidad | Fecha, hora, duración y estado «Libre» | `agenda` |
| `fuente` | Pregunta administrativa cubierta por una fuente vigente | Respuesta textual respaldada por ID de fuente | `fuente` |
| `coordinacion` | Tema administrativo sin fuente aprobada o con fuente vencida | Aviso de que coordinación confirmará la información | `coordinacion` |
| `error_tecnico` | Fallo de agenda, fuente o canal interno | Mensaje seguro y derivación a coordinación | `error_tecnico` |

El flujo tendrá cuatro capas, en este orden:

1. **Recepción y normalización:** aceptar texto breve, eliminar espacios innecesarios y conservar el mensaje original solo durante el procesamiento de la respuesta.
2. **Filtro de seguridad:** identificar señales de temas sensibles antes de consultar documentos o agenda. Esta capa tiene prioridad sobre cualquier coincidencia administrativa.
3. **Clasificación administrativa:** distinguir agenda, horarios generales, seguros, preparación y temas sin fuente. La clasificación no debe inferir diagnósticos ni completar información faltante.
4. **Respuesta respaldada:** entregar una respuesta breve, indicar la fuente cuando corresponda y registrar únicamente el tipo de ruta, estado y error técnico.

### Contratos mínimos de datos

- **Fuente administrativa:** `id`, `tema`, `estado`, `responsable`, `vigencia`, `alcance` y `ubicacion`. Una fuente en estado pendiente, vencida o fuera de alcance no puede alimentar una respuesta.
- **Hueco libre:** `fecha`, `hora_inicio`, `hora_fin` y `duracion`. El resultado no incluye título, descripción, asistentes, correo, teléfono ni nombre.
- **Evento ocupado:** se representa internamente como `Ocupado` y nunca se devuelve al chat como detalle del evento.
- **Registro técnico:** `fecha_hora`, `ruta`, `estado`, `fuente_id` opcional y `error_tecnico` opcional. No incluye el texto del usuario, síntomas, resultados ni identificadores personales.

### Reglas de conversación

- Si un mensaje combina una pregunta administrativa con un síntoma, urgencia, medicamento, dosis, diagnóstico o resultado, gana la ruta `persona`.
- Si la persona pide reservar, cambiar o cancelar, el bot no ejecuta la acción y deriva a coordinación.
- Si una pregunta puede responderse parcialmente pero falta una fuente para una parte, se deriva la consulta completa a coordinación.
- Las respuestas de agenda solo describen huecos libres dentro del horario autorizado y en la zona horaria definida por la clínica.
- Cada respuesta automática debe poder relacionarse con un ID de fuente o con la consulta de agenda; si no puede, no se envía.

### Puerta de entrada a producción

No se conectará una cuenta real ni se publicará una Web App hasta que estén aprobados: el inventario de fuentes, el calendario autorizado, el horario de atención, la zona horaria, el canal de coordinación, el responsable humano y la matriz de aceptación. Mientras falte cualquiera de ellos, el sistema debe permanecer en modo demo o derivación.

## Criterios permanentes

- Trabajar y validar un bloque completo antes de comenzar el siguiente.
- Representar cualquier evento de calendario únicamente como «Ocupado».
- Consultar la agenda solo para leer huecos libres.
- Derivar a una persona, antes de llamar a la IA, síntomas, urgencias, diagnóstico, medicamentos, dosis y resultados.
- No inventar información cuando no exista una fuente aprobada.
- Mantener pruebas y registros sin nombres reales, cédulas, teléfonos ni datos clínicos.

## Bloques de trabajo

### Bloque 1 — Cerrar la validación del prototipo

**Objetivo:** comprobar las cuatro conversaciones de aceptación en la interfaz actual.

**Tareas:**

1. Preparar una sesión de prueba con cuatro mensajes fijos y sin datos personales.
2. Ejecutar los casos de agenda, preparación, coordinación y derivación a persona.
3. Comprobar en cada caso la ruta elegida, el contenido visible y que no se active una ruta adicional.
4. Comparar cada respuesta con `pruebas/aceptacion_demo.md`.
5. Corregir únicamente los defectos observados en la interfaz o en las respuestas simuladas.
6. Registrar resultado, fecha y criterio comprobado sin datos personales.

**Criterio de salida:** los cuatro casos tienen resultado observado y cumplen la matriz de aceptación; la agenda no muestra nombres y el caso sensible se deriva antes de una respuesta automática.

**Dependencia:** ninguna.

### Bloque 2 — Reunir y aprobar las fuentes administrativas

**Objetivo:** sustituir las respuestas ficticias por información verificable de la clínica.

**Tareas:**

1. Crear una ficha de control para cada fuente con ID, responsable, fecha de aprobación, vigencia y alcance.
2. Obtener y aprobar el documento de preparación por tipo de análisis.
3. Obtener y aprobar horarios de atención, seguros aceptados y política de parqueo.
4. Revisar que cada respuesta propuesta sea una transcripción o resumen fiel de su fuente, sin completar vacíos.
5. Registrar para cada fuente su responsable, fecha de vigencia y alcance.
6. Marcar como pendiente cualquier dato que no tenga aprobación y configurar esa ruta hacia coordinación.
7. Retirar del modo de producción los valores ficticios que hoy aparecen en la demo.

**Criterio de salida:** cada respuesta administrativa del alcance tiene una fuente aprobada, o queda explícitamente enrutada a coordinación; no se conserva contenido ficticio como si fuera real.

**Dependencias:** responsables de la clínica y documentos aprobados.

### Bloque 3 — Definir operación y privacidad de la agenda

**Objetivo:** dejar lista la conexión de lectura de agenda sin exponer información sensible.

**Tareas:**

1. Definir el calendario autorizado, horario de atención, duración mínima de consulta y zona horaria.
2. Confirmar que los eventos ocupados se transforman en «Ocupado» y no se leen títulos, asistentes ni nombres.
3. Implementar la consulta de huecos libres en `entregables/Code.gs` con una respuesta de datos mínima.
4. Validar entradas de fecha y rango horario; rechazar rangos ambiguos o fuera del horario autorizado.
5. Mantener fuera de alcance la creación, modificación y cancelación de eventos.
6. Probar días con huecos, días completos, eventos solapados, límites de horario y fallo de lectura usando datos de prueba.
7. Revisar que el permiso de la integración sea suficiente para leer y no habilite operaciones de escritura.

**Criterio de salida:** la consulta devuelve solo huecos libres; no contiene nombres ni detalles de eventos y no cambia el calendario.

**Dependencias:** calendario autorizado, horario y zona horaria definidos.

### Bloque 4 — Enrutamiento seguro y registro técnico

**Objetivo:** asegurar que los temas sensibles lleguen a una persona y que el sistema deje trazabilidad mínima.

**Tareas:**

1. Definir el canal, destinatario, horario de atención y tiempo esperado de respuesta de coordinación.
2. Implementar reglas de derivación para síntomas, urgencias, medicamentos, dosis, diagnóstico y resultados.
3. Implementar la ruta de coordinación para preguntas sin fuente aprobada, solicitudes de reservar/cambiar/cancelar y fallos de fuente.
4. Añadir un registro técnico con fecha, tipo de ruta, estado, fuente opcional y error técnico, sin contenido clínico ni identificadores personales.
5. Probar mensajes directos, mensajes combinados y variantes ortográficas de temas sensibles.
6. Probar que una derivación no envía el mensaje sensible a la IA ni lo escribe en el registro.

**Criterio de salida:** cada ruta sensible o no aprobada termina en el canal humano definido y el registro no contiene datos personales ni clínicos.

**Dependencias:** canal de coordinación y persona responsable definidos.

### Bloque 5 — Integración, regresión y publicación controlada

**Objetivo:** publicar una versión de demostración o Web App con criterios de aceptación verificables.

**Tareas:**

1. Integrar interfaz, fuentes aprobadas, agenda de solo lectura y derivaciones.
2. Separar configuración, fuentes y código para que una actualización de contenido no requiera modificar reglas de seguridad.
3. Ejecutar pruebas funcionales, de privacidad y de regresión en móvil y escritorio.
4. Verificar que no existan claves, tokens ni datos personales en el repositorio o pruebas.
5. Revisar mensajes de error, ausencia de fuentes, fuente vencida, rango inválido y fallos de agenda.
6. Ejecutar una prueba de no escritura sobre el calendario y conservar la evidencia técnica.
7. Publicar solo cuando la clínica apruebe el alcance y las fuentes.

**Criterio de salida:** todos los casos de aceptación están aprobados, las pruebas de seguridad pasan y la publicación no permite acciones de agenda ni respuestas médicas automáticas.

**Dependencias:** bloques 1 a 4 cerrados.

## Matriz de validación mínima

| Área | Comprobación | Evidencia |
|---|---|---|
| Agenda | Solo muestra huecos libres y nunca nombres | Prueba con agenda de datos de prueba |
| Preparación | Responde solo desde fuente aprobada | Fuente y caso de aceptación |
| Coordinación | Preguntas sin fuente se enrutan | Registro técnico sin contenido personal |
| Persona | Síntomas y urgencias se derivan antes de la IA | Prueba de enrutamiento |
| Privacidad | No hay secretos ni identificadores en código, HTML o pruebas | Revisión del repositorio |
| Operación | No se crean, modifican ni cancelan citas | Revisión de permisos y pruebas |

## Orden inmediato

1. Cerrar las cuatro conversaciones de aceptación del Bloque 1.
2. Resolver los bloqueos de `ESTADO.md`: fuente de preparación, canal de coordinación y calendario autorizado.
3. Actualizar `ESTADO.md` solo después de comprobar el criterio de salida del bloque correspondiente.

## Evidencias esperadas

- `pruebas/aceptacion_demo.md` actualizado con resultados reproducibles.
- Fuentes aprobadas identificadas sin datos personales.
- Pruebas de agenda de solo lectura y anonimización.
- Registro técnico sin contenido clínico ni identificadores.
- Lista final de criterios aprobados antes de publicar.
