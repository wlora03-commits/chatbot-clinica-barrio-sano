# Descripción y mapa conceptual de instrucciones

## Propósito

Este documento reúne las instrucciones, solicitudes y documentos comprobables que orientaron la creación del chatbot de recepción virtual de Clínica Barrio Sano. Se organiza como un mapa conceptual para mostrar la relación entre cada entrada, la decisión que produce y el archivo donde queda la evidencia.

## Límite de trazabilidad

El repositorio no contiene un historial completo de conversaciones ni un registro separado de prompts. Por eso, este inventario no reconstruye ni inventa prompts que no estén guardados. Incluye únicamente:

- las instrucciones permanentes del proyecto;
- las solicitudes y decisiones escritas en los documentos del repositorio;
- la solicitud actual de crear este documento y registrarla en la bitácora.

## Mapa conceptual general

```text
Instrucciones del proyecto (AGENTS.md)
                 │
                 ▼
Documento rector: alcance + límites + rutas de aceptación
(documento_clinica_barrio_sano.md)
                 │
        ┌────────┼────────┬───────────────┐
        ▼        ▼        ▼               ▼
  Instrucciones  Decisiones  Fuentes      Plan de trabajo
  del bot        de derivación aprobadas  y bloques
  (Atlas/)       humana       (Atlas/     (PLAN_TRABAJO.md)
                 (Atlas/)    documentos/)
        └────────┬────────┴───────┬───────┘
                 ▼               ▼
       Prototipo web        Matriz de pruebas
       (entregables/)       (pruebas/)
                 │               │
                 └───────┬───────┘
                         ▼
              Bitácora y auditoría
       (bitacora_clinica_barrio_sano.md)
                         │
                         ▼
              Descripción trazable
                    (este archivo)
```

## Mapa de comandos, prompts y solicitudes documentadas

| Entrada documentada | Fuente | Comando o intención operativa | Resultado esperado | Evidencia relacionada |
|---|---|---|---|---|
| Instrucción de trabajar un bloque a la vez | `AGENTS.md` | Leer el estado, ejecutar un solo bloque y validarlo antes de avanzar | No mezclar fases ni declarar cierre sin criterio comprobado | `ESTADO.md`, `PLAN_TRABAJO.md` |
| Solicitud de crear un recepcionista virtual | `documento_clinica_barrio_sano.md` | Resolver preguntas administrativas con información aprobada | Responder agenda, preparación u otros temas aprobados sin opinión médica | `entregables/Index.html`, `entregables/Code.gs` |
| Solicitud de consultar disponibilidad | `documento_clinica_barrio_sano.md`, `PLAN_TRABAJO.md` | Leer CalendarApp y calcular huecos libres | Mostrar solo fecha, hora, duración y estado libre | `Atlas/instrucciones_bot.md` |
| Restricción de privacidad de agenda | `AGENTS.md`, `documento_clinica_barrio_sano.md` | Convertir eventos ocupados en «Ocupado» y ocultar metadatos | No exponer nombres, títulos, asistentes ni correos | `PLAN_TRABAJO.md`, `bitacora_clinica_barrio_sano.md` |
| Solicitud de no agendar | `AGENTS.md`, `PLAN_TRABAJO.md` | Impedir creación, modificación o cancelación de citas | Derivar esas solicitudes a coordinación | `Atlas/instrucciones_bot.md` |
| Solicitud de derivar temas sensibles | `Atlas/decisiones_persona.md` | Detectar síntomas, urgencias, diagnósticos, medicamentos, dosis y resultados antes de la IA | Detener el flujo automático y pasar a una persona | `Atlas/decisiones_persona.md` |
| Solicitud de responder solo con fuentes aprobadas | `Atlas/instrucciones_bot.md`, `PLAN_TRABAJO.md` | Buscar una fuente vigente antes de responder | Responder con respaldo o derivar; nunca completar vacíos | `Atlas/documentos/CLI-03_preparacion_analisis.md` |
| Solicitud de preparación de análisis | `documento_clinica_barrio_sano.md`, `Atlas/documentos/CLI-03_preparacion_analisis.md` | Consultar la ficha oficial del análisis | Mientras la fuente esté pendiente, derivar a coordinación | `ESTADO.md`, `pruebas/aceptacion_demo.md` |
| Solicitud de probar cuatro conversaciones | `PLAN_TRABAJO.md`, `pruebas/aceptacion_demo.md` | Ejecutar agenda, preparación, coordinación y persona | Registrar resultado observado sin datos personales | `pruebas/aceptacion_demo.md` |
| Solicitud de registro técnico mínimo | `PLAN_TRABAJO.md` | Registrar fecha, ruta, estado, fuente opcional y error técnico | No guardar mensajes, síntomas ni identificadores | `bitacora_clinica_barrio_sano.md` |
| Solicitud actual: crear este documento y actualizar la bitácora | Mensaje de la persona usuaria, 2026-11-24 | Crear `descripcion.md` como mapa conceptual y agregar la solicitud a la bitácora | Dejar trazabilidad de esta entrega y validar los archivos modificados | `descripcion.md`, `bitacora_clinica_barrio_sano.md` |

## Relación entre solicitudes y construcción

```text
Alcance administrativo
        │
        ├── disponibilidad ──► CalendarApp de solo lectura ──► huecos libres
        ├── fuente aprobada ─► respuesta respaldada ─────────► ID de fuente
        ├── sin fuente ──────► coordinación ─────────────────► derivación
        └── tema sensible ──► persona antes de IA ──────────► flujo detenido

Todas las rutas
        │
        ├── sin claves, tokens ni datos personales
        ├── sin nombres de pacientes
        └── con prueba y criterio de aceptación documentados
```

## Criterio de aceptación de este documento

- Existe un documento llamado `descripcion.md`.
- El documento presenta un mapa conceptual y una tabla de trazabilidad.
- Cada entrada indica su fuente y el resultado esperado.
- La solicitud actual queda registrada en la bitácora.
- No se incluyen claves, tokens, nombres de pacientes, teléfonos, cédulas ni resultados clínicos.
