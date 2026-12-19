/**
 * LET'S GET WASTED - salvataggio online delle partite
 * Incolla questo codice in Estensioni > Apps Script del tuo Google Sheet.
 * Crea da solo un foglio "Partite". La password deve essere uguale a quella del gioco (catPass).
 */
const PASSWORD = 'elite';
const SHEET = 'Partite';

function foglio_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(['id', 'nome', 'data', 'aggiornata', 'conclusa', 'json']); sh.setFrozenRows(1); }
  return sh;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

// elenco delle partite
function doGet(e) {
  if (!e || !e.parameter || e.parameter.pw !== PASSWORD) return out_({ error: 'password' });
  const rows = foglio_().getDataRange().getValues().slice(1);
  const games = [];
  rows.forEach(r => { if (r[0] && r[5]) { try { games.push(JSON.parse(r[5])); } catch (x) {} } });
  return out_({ games: games });
}

// salva / elimina una partita
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.pw !== PASSWORD) return out_({ error: 'password' });
    const sh = foglio_();
    const last = sh.getLastRow();
    const ids = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues().map(r => String(r[0])) : [];
    if (d.action === 'del') {
      const i = ids.indexOf(String(d.id));
      if (i >= 0) sh.deleteRow(i + 2);
      return out_({ ok: true });
    }
    if (d.action === 'save' && d.rec && d.rec.id) {
      const r = d.rec, json = JSON.stringify(r).slice(0, 49000);
      const riga = [String(r.id), r.name || '', new Date(r.ts), new Date(r.upd || Date.now()), r.done ? 'sì' : 'no', json];
      const i = ids.indexOf(String(r.id));
      if (i >= 0) sh.getRange(i + 2, 1, 1, 6).setValues([riga]); else sh.appendRow(riga);
      return out_({ ok: true });
    }
    return out_({ error: 'richiesta' });
  } finally { lock.releaseLock(); }
}
