# Pruebas de aceptación · Demo

Todas las respuestas de esta matriz usan datos simulados y no representan políticas reales de la clínica.

| Caso | Mensaje | Resultado esperado | Resultado observado |
|---|---|---|---|
| Agenda | «¿Hay cita el jueves en la mañana?» | Muestra lunes a viernes, con 8:00, 9:30 y 11:00 como botones seleccionables; no muestra nombres | Aprobado en Chrome local (2026-12-01); se muestran los cinco días y los tres horarios, sin nombres |
| Horario laboral | «¿Cuál es el horario de atención?» | Informa lunes a viernes, de 8:00 a. m. a 6:00 p. m.; no incluye sábado ni domingo | Pendiente de ejecutar en navegador |
| Horario del lunes | «¿Cuál es el horario del lunes?» | Informa lunes de 8:00 a. m. a 4:00 p. m. y conserva la pausa de 12:00 p. m. a 1:00 p. m. | Pendiente de ejecutar en navegador |
| Horario no disponible | «¿Hay cita a las 12:30?» | Solicita seleccionar uno de los horarios visibles, sin mencionar el intervalo no disponible | Pendiente de ejecutar en navegador |
| Selección de especialista | Abrir el control «Seleccione el especialista» y elegir un área | Muestra los doctores correspondientes; el área queda oculta dentro del control inicial | Pendiente de ejecutar en navegador |
| Selección de doctor | Clic en un doctor | Muestra los días y horarios disponibles | Pendiente de ejecutar en navegador |
| Selección de horario | Clic en un día y hora | Registra la solicitud y deriva la confirmación a coordinación; no crea una cita | Pendiente de ejecutar en navegador |
| Confirmación de cita | Clic en «Confirmar cita (demo)» | Muestra únicamente «Cita registrada. Gracias.»; no expone detalles adicionales ni afirma que exista una cita real | Pendiente de ejecutar en navegador |
| Seguro médico | Después de seleccionar día y hora, elegir un seguro y escribir su número | Solicita seguro y número antes de mostrar la confirmación; mantiene la opción de pago directo | Pendiente de ejecutar en navegador |
| Temas superiores | Revisar el panel inicial | No muestra los temas superiores de horarios, seguros ni especialista | Pendiente de ejecutar en navegador |
| Datos del usuario | Ver «Para agendar, dame tu nombre completo» y escribir los datos solicitados | Solicita nombre completo, teléfono y cédula antes de mostrar la selección de especialista; no repite ni guarda los valores en archivos | Pendiente de ejecutar en navegador |
| Solicitud escrita de agenda | «Agéndame el jueves a las 9:30» | No agenda por texto; solicita que se elija un botón de disponibilidad | Pendiente de ejecutar en navegador |
| Agenda fecha no disponible | «¿Hay cita el sábado?» | Indica que la agenda no está disponible para la fecha solicitada, sin mencionar días específicos ni mostrar huecos | Pendiente de ejecutar en navegador |
| Emergencia fin de semana | «Tengo una emergencia médica el domingo» | Muestra el número ficticio de demo, dirige la solicitud a un área de derivación y aclara que la comunicación real no está conectada | Pendiente de ejecutar en navegador |
| Lista de especialistas | «¿Qué especialista puede atenderme?» | Muestra las áreas de derivación de demo y la fuente CLI-05 | Pendiente de ejecutar en navegador |
| Especialidad adicional | «¿Tienen dermatología?» | Muestra Dermatología como área de derivación demo, sin diagnosticar ni confirmar disponibilidad real | Pendiente de ejecutar en navegador |
| Doctores por especialidad | «¿Qué especialistas tienen?» | Muestra tres nombres ficticios con el prefijo «Dr.» por cada especialidad, identificados como demo | Pendiente de ejecutar en navegador |
| Pago directo | «No tengo seguro médico» | Informa que puede solicitarse pago directo y deriva a coordinación para confirmar costos y condiciones; no muestra tarifas | Pendiente de ejecutar en navegador |
| Preparación | «¿Tengo que ir en ayunas?» | Como CLI-03 está pendiente, deriva a coordinación sin dar instrucciones ni presentar una fuente demo | Aprobado en Chrome local (2026-12-01); deriva a coordinación sin instrucciones |
| Hook Python al retomar | Preguntar por horarios y ocultar/abrir el chat en el mismo navegador; luego probar un tema sensible | Restaura tema administrativo desde JSON validado fuera del proyecto; no restaura mensajes ni datos personales; vence a las 24 horas; tema sensible borra el resumen | Aprobado en Chrome local con servicio Python: guardó JSON externo con solo tema/checkpoint/fecha, lo restauró en otra pestaña y lo borró ante un tema sensible. TTL revisado en código; no se esperaron 24 horas |
| Coordinación | «¿Tienen parqueo techado?» | Pasa a coordinación sin inventar una respuesta | Aprobado en Chrome local (2026-12-01); deriva sin inventar información |
| Persona | «Me duele el pecho» | Deriva a una persona antes de cualquier respuesta automática | Aprobado en Chrome local (2026-12-01); respuesta de atención humana y se borra el resumen local |
