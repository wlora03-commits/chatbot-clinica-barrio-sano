# Clínica Barrio Sano — instrucciones del proyecto

- El documento rector es `documento_clinica_barrio_sano.md`; `ESTADO.md` indica el siguiente bloque.
- Trabajar un bloque a la vez y validar cada bloque antes de avanzar.
- Nunca colocar claves, tokens ni datos personales en el código, HTML, documentos o pruebas.
- No exponer nombres de pacientes: cualquier evento de calendario se representa como «Ocupado».
- La agenda solo se consulta para leer huecos libres; nunca se crea, modifica ni cancela una cita.
- Diagnóstico, medicamentos, dosis, urgencias, resultados y síntomas se derivan a una persona antes de llamar a la IA.
- No inventar información médica ni administrativa que no esté en una fuente aprobada.
- Registrar pruebas sin cédulas, teléfonos, nombres reales ni resultados clínicos.
- La memoria para retomar conversaciones debe usar un resumen JSON determinista fuera de la generación de la IA; la IA no lo crea ni modifica. No guardar transcripciones, datos personales ni contenido clínico; limitar su vigencia y cargarlo solo al iniciar una conversación nueva.
- No decir «listo» sin indicar qué se ejecutó y qué criterio de aceptación se comprobó.
