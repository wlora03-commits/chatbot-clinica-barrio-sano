---
titulo: "Auditoría general · Recepcionista virtual de Clínica Barrio Sano"
fecha: 2026-11-23
alcance: "Documentación, prototipo web, seguridad, privacidad, pruebas y preparación para despliegue"
estado: "prototipo no apto para producción"
---

# Auditoría general

## Resultado ejecutivo

El proyecto tiene una base documental clara y un prototipo visual funcional, pero todavía no está listo para conectarse a una agenda real ni para publicarse como servicio clínico. La agenda, las fuentes administrativas, el canal de coordinación y el registro técnico siguen sin configuración.

Se confirmó un riesgo técnico de seguridad en la interfaz: el texto introducido por la persona se inserta mediante `innerHTML` sin escape. También se confirmó una contradicción entre las reglas aprobadas y la demo: la interfaz responde instrucciones ficticias de preparación y seguros aunque las fuentes estén pendientes.

## Alcance y método

Se revisaron:

- [PLAN_TRABAJO.md](PLAN_TRABAJO.md), [ESTADO.md](ESTADO.md) y [documento_clinica_barrio_sano.md](documento_clinica_barrio_sano.md).
- [Atlas/instrucciones_bot.md](Atlas/instrucciones_bot.md), [Atlas/decisiones_persona.md](Atlas/decisiones_persona.md) y [Atlas/Fuentes/fuentes.md](Atlas/Fuentes/fuentes.md).
- [entregables/Index.html](entregables/Index.html) y [entregables/Code.gs](entregables/Code.gs).
- [pruebas/aceptacion_demo.md](pruebas/aceptacion_demo.md) y los `LEEME.md` del proyecto.
- Inventario de archivos y búsqueda de secretos, datos personales, operaciones de calendario y patrones de inserción HTML.
- Diagnósticos de Problems de VS Code sobre los archivos principales.

La auditoría es estática. No se conectó una cuenta de Google, no se consultó un calendario real y no se ejecutó un despliegue. Por tanto, los permisos efectivos de Apps Script, la configuración de la Web App y el comportamiento de una URL publicada siguen pendientes de verificación.

## Hallazgos

### Bloqueadores

| ID | Hallazgo | Evidencia | Impacto | Acción requerida |
|---|---|---|---|---|
| B-01 | La implementación real no existe todavía | `Code.gs` deja `getAvailableSlots_` con `throw new Error` y las fuentes están en estado «Pendiente» | No hay agenda, fuentes ni coordinación operativas | Mantener el modo demo y completar Bloques 2, 3 y 4 antes de publicar |
| B-02 | La demo contradice la regla de fuentes aprobadas | `Index.html` responde preparación y seguros ficticios; `CLI-03` indica que debe derivar hasta recibir aprobación | Puede presentarse información administrativa o de preparación como si fuera válida | Cambiar esas rutas a coordinación mientras no exista una fuente aprobada |

### Riesgos altos

| ID | Hallazgo | Evidencia | Impacto | Acción requerida |
|---|---|---|---|---|
| A-01 | Inserción de HTML no escapada | `addMessage()` construye `innerHTML` con `text`, que contiene el mensaje de la persona | Una entrada con HTML o script puede alterar la interfaz y ejecutar contenido en el navegador | Crear nodos con `textContent`; generar el HTML de presentación solo con datos constantes o escapar cualquier valor antes de insertar |
| A-02 | Las reglas de seguridad viven solo en el navegador | `PERSON_PATTERNS`, `answer()` y el enrutamiento están en `Index.html`; `Code.gs` no valida mensajes | Un futuro cliente o integración podría saltarse el filtro; además, las reglas no están centralizadas en servidor | Repetir las validaciones críticas en Apps Script antes de consultar fuentes, agenda o IA |
| A-03 | Detección de temas sensibles incompleta | Las expresiones regulares dependen de coincidencias concretas y no normalizan tildes, variantes o mensajes combinados | Un mensaje sensible puede clasificarse como administrativo | Normalizar Unicode, ampliar casos de prueba y hacer que la ruta `persona` tenga prioridad en servidor |
| A-04 | Política de publicación no implementada | `doGet()` permite `ALLOWALL` y no existe configuración documentada de acceso, audiencia ni reversión | La Web App podría quedar embebible o accesible más allá del alcance aprobado | Definir acceso, justificar el uso de iframe, revisar permisos y publicar solo una versión identificable |

### Riesgos medios

| ID | Hallazgo | Evidencia | Impacto | Acción requerida |
|---|---|---|---|---|
| M-01 | La matriz de aceptación está incompleta y usa expectativas ficticias | Preparación figura como «pendiente de ejecutar» y espera una respuesta ficticia | No demuestra el comportamiento aprobado del producto | Separar pruebas demo de pruebas de aceptación y actualizar el caso para derivación hasta tener fuente |
| M-02 | No hay pruebas automatizadas ni casos negativos | No hay archivos de pruebas, `package.json`, manifiesto de Apps Script ni matriz de errores | Cambios futuros pueden romper privacidad o enrutamiento sin detectarse | Crear pruebas para XSS, tildes, temas combinados, fuentes ausentes, errores de agenda y no escritura |
| M-03 | No existe registro técnico operativo | El plan lo exige, pero no hay implementación ni esquema persistido | No se puede auditar una derivación o un fallo sin guardar datos sensibles | Implementar el esquema mínimo: fecha, ruta, estado, fuente opcional y error técnico |
| M-04 | Configuración y permisos no están formalizados | No existe documento de calendario autorizado, zona horaria, horario ni canal humano | La integración puede consultar el recurso equivocado o fallar sin ruta de respaldo | Crear `docs/configuracion_operativa.md` y aprobarlo antes de conectar servicios reales |
| M-05 | La documentación de estado está desactualizada | `ESTADO.md`, `HOME.md` y el documento rector conservan fecha 2026-11-18 pese a cambios posteriores | Se pierde trazabilidad sobre el plan y el siguiente bloque | Actualizar fechas y registrar la auditoría sin declarar fases cerradas prematuramente |

### Riesgos bajos o mejoras pendientes

| ID | Hallazgo | Evidencia | Acción recomendada |
|---|---|---|---|
| L-01 | La interfaz muestra un nombre completo para la recepcionista de demo | `Index.html` muestra «Pamela Andersón Pérez» | Usar un rol genérico o confirmar que el nombre está autorizado; mantener la demo sin datos personales |
| L-02 | Las rutas de imágenes son relativas al repositorio | `Index.html` usa `../img/...` | Verificar las rutas en la Web App publicada y documentar el método de carga de recursos |
| L-03 | No hay inventario de dependencias o manifiesto de despliegue | No se encontró `appsscript.json`, `clasp.json`, `package.json` ni `.gitignore` | Añadirlos cuando se adopte el flujo de despliegue correspondiente |
| L-04 | La política de retención y borrado no está documentada | Solo se indica qué no guardar | Definir cuánto tiempo se conserva el registro técnico y quién puede consultarlo |

## Cumplimiento del alcance

| Área | Estado | Evaluación |
|---|---|---|
| Alcance administrativo | Parcial | Está documentado, pero aún usa respuestas ficticias |
| Derivación de temas sensibles | Parcial | Está implementada en la demo, pero no en servidor y requiere más variantes |
| Agenda de solo lectura | No implementado | Solo existe una función pendiente |
| Anonimización de eventos | Diseñada | No se ha comprobado contra CalendarApp real |
| Fuentes aprobadas | No implementado | Todas las fuentes están pendientes |
| Registro técnico | No implementado | Falta código, almacenamiento y pruebas |
| Privacidad | Parcial | No hay secretos encontrados, pero existe riesgo XSS y falta política operativa |
| Pruebas | Parcial | Hay matriz demo, pero falta el caso de preparación ejecutado y pruebas negativas |
| Despliegue | No implementado | `doGet()` es una plantilla y no hay configuración de publicación |

## Plan de remediación priorizado

1. Corregir `innerHTML` y añadir una prueba de entrada HTML.
2. Cambiar preparación y seguros ficticios a derivación mientras no haya fuentes aprobadas.
3. Implementar normalización y filtro de seguridad en Apps Script.
4. Crear la matriz de pruebas funcionales, negativas, de privacidad y de no escritura.
5. Aprobar fuentes, calendario, horario, zona horaria y canal de coordinación.
6. Implementar agenda de solo lectura con datos de prueba y salida mínima.
7. Implementar el registro técnico sin texto de mensajes ni datos clínicos.
8. Definir acceso de la Web App, permisos mínimos, versión y reversión.
9. Actualizar `ESTADO.md`, `HOME.md` y el documento rector con la fecha y evidencias reales.
10. Ejecutar una auditoría de cierre antes del piloto.

## Criterio para salir de prototipo

El proyecto puede avanzar a piloto solo cuando:

- ninguna respuesta administrativa proviene de datos ficticios;
- el filtro sensible se ejecuta en servidor antes de cualquier IA, fuente o agenda;
- la agenda devuelve únicamente huecos libres y no ejecuta operaciones de escritura;
- existen pruebas de XSS, variantes de lenguaje, mensajes combinados y errores;
- el registro técnico no contiene mensajes, síntomas, resultados ni identificadores;
- la clínica aprueba fuentes, permisos, canal humano, acceso y versión publicada.

## Conclusión

La estructura conceptual es adecuada para continuar, pero el estado real es **prototipo validable**, no sistema listo para producción. Los bloqueadores inmediatos son sustituir las respuestas ficticias, eliminar el riesgo XSS y formalizar la configuración operativa antes de conectar servicios reales.
