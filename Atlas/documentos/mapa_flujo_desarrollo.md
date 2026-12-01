# Mapa de flujo del desarrollo del chatbot

## Propósito

Este documento describe, paso por paso, cómo se ha desarrollado el chatbot de recepción virtual de Clínica Barrio Sano, qué decisión se tomó en cada etapa, qué evidencia la respalda y qué condición debe cumplirse antes de avanzar.

El mapa separa lo que ya está construido de lo que está planificado. No representa como terminado ningún componente que todavía dependa de una fuente, permiso, canal o aprobación de la clínica.

## Flujo general

```mermaid
flowchart TD
    A[1. Encargo y objetivo] --> B[2. Alcance y límites]
    B --> C[3. Rutas de aceptación]
    C --> D[4. Decisiones de seguridad y privacidad]
    D --> E[5. Arquitectura por componentes]
    E --> F[6. Documentación de fuentes y reglas]
    F --> G[7. Prototipo visual con datos simulados]
    G --> H[8. Pruebas y auditoría]
    H --> I{¿La evidencia cumple el bloque?}
    I -- No --> J[Corregir o mantener derivación]
    J --> H
    I -- Sí --> K[Avanzar al siguiente bloque]
    K --> L[9. Fuentes aprobadas]
    L --> M[10. Agenda de solo lectura]
    M --> N[11. Registro técnico y canal humano]
    N --> O[12. Integración y publicación controlada]
    O --> P[13. Piloto y operación]
```

## Desarrollo paso por paso

### Paso 1 — Recibir el encargo

**Objetivo:** construir un recepcionista virtual para responder consultas administrativas frecuentes: horarios, seguros y preparación de análisis.

**Decisión:** el chatbot no sustituye el criterio humano ni ofrece opiniones médicas.

**Evidencia:** [documento_clinica_barrio_sano.md](../../documento_clinica_barrio_sano.md), sección «El encargo».

**Salida:** objetivo inicial y usuarios previstos.

### Paso 2 — Definir el alcance y los límites

Se establecieron las reglas que limitan el sistema:

- la agenda solo se consulta para leer huecos libres;
- el chatbot nunca crea, modifica ni cancela citas;
- los eventos ocupados se representan como «Ocupado»;
- síntomas, urgencias, diagnósticos, medicamentos, dosis y resultados se derivan a una persona;
- una pregunta sin fuente aprobada se deriva a coordinación;
- no se registran cédulas, teléfonos, nombres ni datos clínicos.

**Evidencia:** [documento_clinica_barrio_sano.md](../../documento_clinica_barrio_sano.md), sección «Alcance y límites»; [AGENTS.md](../../AGENTS.md).

**Salida:** límites funcionales, médicos y de privacidad.

### Paso 3 — Convertir el alcance en rutas de aceptación

Se definieron cuatro conversaciones que permiten comprobar el comportamiento básico:

| Caso | Ruta esperada | Resultado |
|---|---|---|
| Disponibilidad | `agenda` | Muestra únicamente huecos libres |
| Preparación | `fuente` cuando exista aprobación; mientras tanto `coordinacion` | Responde solo con una fuente vigente |
| Tema administrativo no aprobado | `coordinacion` | No inventa una respuesta |
| Síntoma o urgencia | `persona` | Detiene el flujo automático antes de la IA |

**Evidencia:** [documento_clinica_barrio_sano.md](../../documento_clinica_barrio_sano.md), sección «Listo cuando»; [pruebas/aceptacion_demo.md](../../pruebas/aceptacion_demo.md).

**Salida:** matriz inicial de aceptación.

### Paso 4 — Fijar las decisiones de seguridad y privacidad

Antes de construir la interfaz se fijaron cuatro decisiones:

1. CalendarApp será de solo lectura.
2. Los datos visibles de la agenda serán mínimos y anónimos.
3. El filtro de temas sensibles se ejecutará antes de consultar fuentes, agenda o IA.
4. Las respuestas sin respaldo se derivarán a coordinación.

**Evidencia:** [documento_clinica_barrio_sano.md](../../documento_clinica_barrio_sano.md), sección «Decisiones iniciales»; [Atlas/decisiones_persona.md](../decisiones_persona.md).

**Salida:** reglas que no pueden ser anuladas por una coincidencia administrativa.

### Paso 5 — Diseñar la arquitectura

Se separó el sistema en componentes con responsabilidades concretas:

```text
Persona usuaria
      │
      ▼
Interfaz HTML/CSS/JavaScript
      │
      ▼
Normalización y validación en Apps Script
      │
      ▼
Filtro de seguridad
      ├── sensible ─────────► persona
      └── no sensible ──────► router administrativo
                                  ├── agenda ─────► CalendarApp, solo lectura
                                  ├── fuente ─────► documento aprobado
                                  ├── coordinación ► canal humano
                                  └── error ──────► respuesta segura + registro
```

Los ocho componentes definidos son: interfaz, normalizador, filtro de seguridad, router, registro de fuentes, adaptador de agenda, adaptador humano y registro técnico/configuración.

**Evidencia:** [PLAN_TRABAJO.md](../../PLAN_TRABAJO.md), secciones «Componentes del sistema» y «Flujo técnico completo»; [bitacora_clinica_barrio_sano.md](../../bitacora_clinica_barrio_sano.md), Sesión 3.

**Salida:** diseño técnico y orden de construcción.

### Paso 6 — Crear la documentación de reglas y fuentes

Se documentaron las instrucciones del bot y los temas que siempre requieren una persona. También se creó CLI-03 para controlar la preparación de análisis.

CLI-03 quedó correctamente en estado pendiente: hasta que la clínica apruebe una ficha por análisis, no se puede afirmar si existe ayuno ni dar instrucciones de preparación.

**Evidencia:** [Atlas/instrucciones_bot.md](../instrucciones_bot.md); [Atlas/decisiones_persona.md](../decisiones_persona.md); [CLI-03_preparacion_analisis.md](CLI-03_preparacion_analisis.md).

**Salida:** reglas de conversación y control de fuentes.

### Paso 7 — Construir el prototipo

Se creó una interfaz responsive con HTML, CSS y JavaScript, además de una plantilla de Apps Script para una futura Web App.

En esta fase se utilizaron datos simulados para visualizar las rutas. El prototipo no representa todavía una conexión real con CalendarApp ni con fuentes aprobadas.

**Evidencia:** [entregables/Index.html](../../entregables/Index.html); [entregables/Code.gs](../../entregables/Code.gs); [entregables/LEEME.md](../../entregables/LEEME.md).

**Salida:** demostración navegable y punto de entrada para Apps Script.

### Paso 8 — Ejecutar pruebas y auditoría

Se comprobaron en navegador la agenda, la coordinación y la derivación por síntoma. La preparación quedó pendiente de ejecución completa y, además, se identificó que la demo todavía muestra contenido ficticio de preparación y seguros.

La auditoría también detectó riesgos técnicos que deben corregirse antes de una publicación: datos simulados presentados como respuestas y uso de `innerHTML` sin escape.

**Evidencia:** [pruebas/aceptacion_demo.md](../../pruebas/aceptacion_demo.md); [AUDITORIA_GENERAL.md](../../AUDITORIA_GENERAL.md); [bitacora_clinica_barrio_sano.md](../../bitacora_clinica_barrio_sano.md), Sesión 4.

**Salida:** hallazgos, pruebas observadas y lista de correcciones.

### Paso 9 — Aprobar las fuentes administrativas

Esta es la siguiente etapa operativa. Para cada tema se debe registrar ID, responsable, aprobación, vigencia, alcance y ubicación de la fuente.

Mientras una fuente esté pendiente, vencida o fuera de alcance, la respuesta debe ir a coordinación. Los valores ficticios del prototipo no pueden pasar a producción.

**Puerta de salida:** cada respuesta administrativa tiene una fuente aprobada o una derivación explícita.

**Evidencia de planificación:** [PLAN_TRABAJO.md](../../PLAN_TRABAJO.md), «Bloque 2 — Reunir y aprobar las fuentes administrativas»; [ESTADO.md](../../ESTADO.md).

### Paso 10 — Conectar la agenda de solo lectura

Se debe definir el calendario autorizado, horario, duración mínima y zona horaria. Después se implementará la consulta de huecos libres sin leer ni devolver títulos, asistentes, correos o nombres.

**Puerta de salida:** la consulta devuelve únicamente huecos libres y no modifica el calendario.

**Evidencia de planificación:** [PLAN_TRABAJO.md](../../PLAN_TRABAJO.md), «Bloque 3 — Definir operación y privacidad de la agenda».

### Paso 11 — Implementar derivaciones y registro técnico

Se debe configurar el canal humano y aplicar las rutas `persona`, `coordinacion` y `error_tecnico`. El registro técnico solo podrá conservar fecha, ruta, estado, fuente opcional y error técnico.

**Puerta de salida:** los temas sensibles no llegan a la IA y el registro no conserva el mensaje ni datos personales o clínicos.

**Evidencia de planificación:** [PLAN_TRABAJO.md](../../PLAN_TRABAJO.md), «Bloque 4 — Enrutamiento seguro y registro técnico».

### Paso 12 — Integrar, probar y publicar de forma controlada

La publicación solo puede ocurrir después de integrar interfaz, fuentes, agenda de solo lectura y derivaciones, y de pasar pruebas funcionales, de privacidad, de regresión y de no escritura.

**Puerta de salida:** todas las conversaciones de aceptación pasan, las fuentes están aprobadas y la clínica define responsables, permisos y reversión.

**Evidencia de planificación:** [PLAN_TRABAJO.md](../../PLAN_TRABAJO.md), «Bloque 5 — Integración, regresión y publicación controlada».

### Paso 13 — Operar y mantener

Después del piloto se debe revisar periódicamente la vigencia de las fuentes, los errores técnicos, los cambios de permisos y la evidencia de las pruebas. Cada cambio debe quedar registrado antes de promover una nueva versión.

**Puerta de salida:** mantenimiento documentado y posibilidad de volver a una versión aprobada.

**Evidencia de planificación:** [PLAN_TRABAJO.md](../../PLAN_TRABAJO.md), fases 6 y 7.

## Estado del flujo al 2026-11-25

```text
Definición ────────► completada
Alcance y reglas ──► completados
Arquitectura ──────► documentada
Prototipo ─────────► creado con datos simulados
Auditoría ─────────► realizada
Fuentes ───────────► pendientes de aprobación
Agenda real ───────► no conectada
Canal humano ──────► no definido
Registro técnico ──► no conectado
Publicación ───────► bloqueada hasta cerrar dependencias
```

## Criterio de uso del mapa

Este mapa se debe actualizar cuando se cierre un bloque, se apruebe una fuente, se modifique una decisión de arquitectura o se complete una prueba. No se debe marcar una etapa como completada solo porque exista código: debe existir evidencia y cumplirse su puerta de salida.

## Criterios de seguridad permanentes

- No incluir claves, tokens ni datos personales.
- No exponer nombres de pacientes; los eventos ocupados son «Ocupado».
- No crear, modificar ni cancelar citas.
- Derivar temas sensibles a una persona antes de llamar a la IA.
- No inventar información médica ni administrativa.
- Registrar pruebas sin cédulas, teléfonos, nombres reales ni resultados clínicos.
