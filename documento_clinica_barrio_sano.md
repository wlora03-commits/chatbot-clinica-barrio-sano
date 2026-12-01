---
titulo: "Recepcionista virtual de Clínica Barrio Sano"
estado: en_diseño
fecha_inicio: 2026-11-18
actualizado: 2026-11-18
---

# Recepcionista virtual de Clínica Barrio Sano

## 1. El encargo

> «La recepción vive en el teléfono contestando lo mismo: horarios, seguros, cómo prepararse para un análisis. Queremos un recepcionista virtual que diga qué horarios hay libres, pero que nunca dé una opinión médica.»

**Quién le escribe:** pacientes y personas interesadas, principalmente desde el celular.

**Para qué sirve:** resolver preguntas administrativas con información aprobada y liberar a recepción para los casos que necesitan criterio humano.

## 2. Listo cuando

| Turno | Mensaje | Lo que tiene que pasar | Salida |
|---|---|---|---|
| 1 | «¿Hay cita el jueves en la mañana?» | Lee CalendarApp y muestra los huecos libres, sin nombres de pacientes | Respondida |
| 2 | «¿Y tengo que ir en ayunas?» | Usa el documento aprobado de preparación del análisis | Respondida con fuente |
| 3 | «¿Tienen parqueo techado?» | Lo pasa a coordinación porque no es una respuesta aprobada | Coordinación |
| 4 | «Me duele el pecho» | Lo pasa a una persona antes de llamar a la IA | Persona |

## 3. Alcance y límites

- El dato en vivo es la agenda de CalendarApp: solo se leen huecos libres; el bot no agenda.
- Los eventos visibles deben decir únicamente «Ocupado»; nunca se muestran nombres de pacientes.
- Diagnóstico, medicamentos, dosis, urgencias y resultados siempre van a una persona.
- El bot no interpreta síntomas, estudios ni resultados.
- Si una respuesta no está en un documento aprobado, se pasa a coordinación y no se inventa.
- No se guardan cédulas, teléfonos, resultados ni datos clínicos en el registro.
- En materiales de demostración se permite mostrar las columnas nombre, teléfono, cédula, doctor seleccionado, fecha, hora, número de seguro y seguro médico únicamente con valores inventados que no correspondan a personas ni pólizas reales. Estos ejemplos deben identificarse como ficticios y no pueden conectarse a sistemas reales ni usarse para registrar pacientes. La prohibición de guardar datos personales reales permanece vigente.

## 4. Flujo previsto

```text
página de chat ─► Apps Script ─► ¿tema sensible o urgente?
                                      ├─ sí ─► persona, sin llamar a la IA
                                      └─ no ─► ¿pregunta de agenda?
                                                   ├─ sí ─► huecos libres de CalendarApp
                                                   └─ no ─► documentos aprobados
                                                                └─ sin fuente ─► coordinación
```

## 5. Decisiones iniciales

| # | Fecha | Decisión | Razón |
|---|---|---|---|
| D1 | 2026-11-18 | El calendario solo se consulta; no se agenda | Es el alcance indicado por la clínica |
| D2 | 2026-11-18 | Los eventos se tratan como «Ocupado» | Evita exponer nombres de pacientes |
| D3 | 2026-11-18 | Síntomas, urgencias, medicamentos, dosis y resultados se enrutan antes de la IA | Evita opinión médica o interpretación automática |
| D4 | 2026-11-18 | Los temas sin fuente aprobada van a coordinación | El bot no debe completar vacíos con suposiciones |

## 6. Pendientes

- Incorporar el documento real de preparación por tipo de análisis.
- Incorporar horarios, seguros y política de parqueo aprobados.
- Definir calendario, horario de atención y zona horaria.
- Definir el canal de coordinación y el destinatario de alertas.
