/**
 * Google Apps Script para recibir logs silenciosos de Recursos Ciberhumanos
 * en una hoja de cálculo de Google Sheets.
 *
 * Pasos para activarlo (solo se hace una vez):
 * 1. Crea una hoja nueva en Google Sheets (o abre la que quieras usar).
 * 2. Ve a Extensiones -> Apps Script, borra el contenido y pega este código.
 * 3. Pulsa "Implementar" -> "Nueva implementación" -> Tipo: "Aplicación web".
 *    - Ejecutar como: "Yo"
 *    - Quién tiene acceso: "Cualquier usuario"
 * 4. Copia la URL terminada en /exec y configúrala en VITE_SHEETS_WEBHOOK_URL.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Fecha (ISO)',
        'Fecha local',
        'Evento',
        'Bot ID',
        'Bot',
        'Fase',
        'Vista',
        'Plataforma',
        'PWA instalada',
        'ID visitante',
        'ID sesión',
      ]);
    }

    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.localDateTime || '',
      data.event || '',
      data.botId || '',
      data.botName || '',
      data.botPhase || '',
      data.viewMode || '',
      data.platform || '',
      data.isStandalone ? 'Sí' : 'No',
      data.visitorId || '',
      data.sessionId || '',
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
