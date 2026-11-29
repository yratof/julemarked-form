/**
 * Google Apps Script — Makermarked Vendor Registration Webhook
 * BOUND script: Extensions > Apps Script in the spreadsheet.
 * Appends form submissions as rows in the "Submissions" sheet.
 * Handles both JSON and form-encoded POST bodies.
 */

var COLUMNS = [
  'Timestamp', 'Full name', 'Company / brand name', 'Email',
  'Phone', 'Website', 'Instagram', 'Facebook', 'Location',
  'Category', 'Stall size', 'About', 'Heard from'
];

function getSheet() {
  var ss;
  try {
    ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) throw new Error('no active spreadsheet');
  } catch (e) {
    ss = SpreadsheetApp.openById('1H7gj9TLxBG7kYGcknwx0aBiZjLUFXhdnUuFhkuvFquo');
  }
  var sheet = ss.getSheetByName('Submissions');
  if (!sheet) sheet = ss.insertSheet('Submissions');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
  }
  return sheet;
}

function parseBody(raw) {
  // Try JSON first
  try { return JSON.parse(raw); } catch (e) {}
  // Fallback: form-encoded
  var params = {};
  var pairs = raw.split('&');
  for (var i = 0; i < pairs.length; i++) {
    var idx = pairs[i].indexOf('=');
    var key = idx > -1 ? decodeURIComponent(pairs[i].substring(0, idx)) : decodeURIComponent(pairs[i]);
    var val = idx > -1 ? decodeURIComponent(pairs[i].substring(idx + 1).replace(/\+/g, ' ')) : '';
    params[key] = val;
  }
  return params;
}

// Map both naming conventions to the same keys
function normField(d, jsonKey, formKey) {
  return d[jsonKey] || d[formKey] || '';
}

function doPost(e) {
  var sheet;
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var d = parseBody(raw);
    sheet = getSheet();

    var row = [
      new Date(),
      normField(d, 'name', 'full_name'),
      d.company || '',
      d.email || '',
      d.phone || '',
      d.website || '',
      d.instagram || '',
      d.facebook || '',
      d.location || '',
      d.category || '',
      normField(d, 'stallSize', 'stall_size'),
      d.about || '',
      d.heard || ''
    ];
    sheet.appendRow(row);
    return out({ status: 'ok' });
  } catch (err) {
    try {
      var ss2 = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById('1H7gj9TLxBG7kYGcknwx0aBiZjLUFXhdnUuFhkuvFquo');
      var dbg = ss2.getSheetByName('Debug') || ss2.insertSheet('Debug');
      dbg.appendRow([new Date(), 'ERROR: ' + err.toString()]);
    } catch (e2) {}
    return out({ status: 'error', message: err.toString() });
  }
}

function doGet() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById('1H7gj9TLxBG7kYGcknwx0aBiZjLUFXhdnUuFhkuvFquo');
    var sheets = ss.getSheets().map(function(s) { return s.getName(); });
    return out({ status: 'ok', spreadsheet: ss.getName(), sheets: sheets });
  } catch (err) {
    return out({ status: 'error', message: err.toString() });
  }
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
