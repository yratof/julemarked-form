/**
 * Google Apps Script — Vendor Registration Webhook
 * 
 * SETUP:
 * 1. Go to https://script.google.com
 * 2. Create a new project
 * 3. Paste this code
 * 4. Create a new Google Sheet (or use an existing one)
 * 5. In the sheet, click Extensions → Apps Script → find this script
 *    OR: In the script, change SPREADSHEET_ID below to your sheet's ID
 * 6. Click Deploy → New deployment → Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 7. Copy the Web App URL (it looks like https://script.google.com/macros/s/AKfycb.../exec)
 * 8. Paste that URL into the WEBHOOK_URL constant in index.html
 * 
 * The script appends each form submission as a new row in the "Submissions" sheet.
 */

var SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
var SHEET_NAME = 'Submissions';

// Columns in order (add new fields here AND in the HTML form)
var COLUMNS = [
  'Timestamp',
  'Full name',
  'Company / brand name',
  'Email',
  'Phone',
  'Website',
  'Instagram',
  'Facebook',
  'Location',
  'Category',
  'Stall size',
  'About',
  'Heard from'
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = ss.getSheetByName(SHEET_NAME);

    // Create the sheet and headers if it doesn't exist yet
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(COLUMNS);
      sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
    }

    // Build the row
    var row = [
      new Date(),
      data.name || '',
      data.company || '',
      data.email || '',
      data.phone || '',
      data.website || '',
      data.instagram || '',
      data.facebook || '',
      data.location || '',
      data.category || '',
      data.stallSize || '',
      data.about || '',
      data.heard || ''
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: GET handler for testing
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Webhook is live. POST form data here.' }))
    .setMimeType(ContentService.MimeType.JSON);
}
