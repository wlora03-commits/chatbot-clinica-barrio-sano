# CLI-01 · Horarios de atención

## Estado

Horario indicado para la demostración; pendiente de aprobación formal de la clínica.

## Horario de referencia

| Días | Horario |
|---|---|
| Lunes | 8:00 a. m. a 4:00 p. m. |
| Martes a viernes | 8:00 a. m. a 6:00 p. m. |
| Pausa no disponible | 12:00 p. m. a 1:00 p. m. |
| Sábado y domingo | No laboramos |

## Regla para el chatbot

- Para cada día laborable, informar el horario indicado en la tabla y mostrar únicamente los espacios simulados disponibles.
- Para sábado o domingo, informar que la clínica no está laborando.
- No mostrar ni permitir citas entre 12:00 p. m. y 1:00 p. m.; ese intervalo es una pausa no disponible.
- No presentar este horario como definitivo hasta que la clínica lo apruebe.
- No crear, modificar ni cancelar citas.
- Si la persona solicita una excepción, una reserva o una confirmación que no esté en la agenda aprobada, derivar a coordinación.
- Mostrar los horarios disponibles como botones seleccionables; la persona debe elegir con un clic.
- Después del clic, derivar la solicitud a coordinación; no agendarlo automáticamente.

## Criterio de aprobación

La clínica debe confirmar los días, las horas, la zona horaria, los feriados y cualquier pausa o excepción antes de conectar la agenda real.
