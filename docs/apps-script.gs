/**
 * StoryCTF flag validator — Google Apps Script Web App.
 *
 * Sheet "flags":
 *   A: chapter (1, 2, 3, ...)
 *   B: flag_sha256 (hex, lowercase)
 *
 * Deploy:
 *   Deploy > New deployment > Web app
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * Use doGet, not doPost: Apps Script redirects POST with a 302, and Go's
 * default HTTP client turns the redirected POST into a GET, dropping the body.
 */

const SECRET = 'change-me';
const SHEET_ID = 'PASTE_SHEET_ID_HERE';

function doGet(e) {
  const flag = String(e.parameter.flag || '').trim();
  const secret = String(e.parameter.secret || '');
  if (secret !== SECRET || !flag) return out({ ok: false });

  const hash = sha256(flag);
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName('flags');
  const rows = sheet.getDataRange().getValues();

  for (let i = 1; i < rows.length; i++) {
    const chapter = Number(rows[i][0]);
    const expected = String(rows[i][1] || '').toLowerCase();
    if (expected && expected === hash) {
      return out({ ok: true, chapter: chapter });
    }
  }
  return out({ ok: false });
}

function sha256(value) {
  return Utilities
    .computeDigest(Utilities.DigestAlgorithm.SHA_256, value, Utilities.Charset.UTF_8)
    .map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); })
    .join('');
}

function out(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
