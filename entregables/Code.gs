/**
 * Punto de entrada para publicar Index.html como una Web App de Apps Script.
 * Este archivo es una plantilla de demostración: los datos del prototipo viven
 * en Index.html y no deben confundirse con una agenda clínica real.
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Clínica Barrio Sano · Recepción virtual')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Próximo bloque: leer huecos libres de CalendarApp sin exponer títulos,
 * asistentes o nombres. No crea ni modifica eventos.
 */
function getAvailableSlots_(date, startHour, endHour) {
  throw new Error('Pendiente de conectar CalendarApp con datos de prueba aprobados.');
}
