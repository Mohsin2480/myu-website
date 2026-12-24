/**
 * Google Apps Script web app that saves sponsor and speaker applications from the website
 * to this Google Sheet. Each form has its own tab ("Sponsors" and "Speakers"); the tab and
 * its header row are created automatically the first time.
 *
 * Setup (full steps in the README, section "Sponsor and speaker applications"):
 *   1. Open the Google Sheet, then Extensions → Apps Script. Replace the editor contents with this file.
 *   2. Change SECRET below to a long random value. Use the same value for the Vercel
 *      environment variable GOOGLE_SHEETS_WEBHOOK_SECRET.
 *   3. Deploy → New deployment → type "Web app". Execute as: Me. Who has access: Anyone.
 *   4. Copy the web app URL (ends in /exec) into GOOGLE_SHEETS_WEBHOOK_URL on Vercel.
 *
 * After editing this script, publish the change with Deploy → Manage deployments → Edit →
 * Version: New version. The URL stays the same.
 */

/** Must match GOOGLE_SHEETS_WEBHOOK_SECRET on Vercel. */
var SECRET = "CHANGE-ME-to-a-long-random-value";

/** The only tabs the website may write to. */
var ALLOWED_SHEETS = ["Sponsors", "Speakers"];

/** Column that holds the submission time; written as a date instead of text. */
var DATE_COLUMN = "Submitted at";

var MAX_COLUMNS = 40;
var MAX_CELL_CHARS = 50000; // Google Sheets' limit per cell

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    if (SECRET.indexOf("CHANGE-ME") === 0 || body.secret !== SECRET) {
      return reply({
        ok: false,
        error: "Unauthorized. Check that SECRET matches GOOGLE_SHEETS_WEBHOOK_SECRET.",
      });
    }
    if (ALLOWED_SHEETS.indexOf(body.sheet) === -1) {
      return reply({ ok: false, error: "Unknown sheet: " + String(body.sheet) });
    }
    var headers = body.headers;
    var values = body.values;
    if (
      !isStringList(headers) ||
      !isStringList(values) ||
      headers.length === 0 ||
      headers.length !== values.length ||
      headers.length > MAX_COLUMNS
    ) {
      return reply({ ok: false, error: "Invalid row." });
    }

    // One write at a time, so two applications sent together cannot overwrite each other.
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      appendApplication(body.sheet, headers, values);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String((err && err.message) || err) });
  }
}

/** Opening the web app URL in a browser shows this; the website only uses POST. */
function doGet() {
  return ContentService.createTextOutput(
    "This web app saves applications from the AWS Student Builder Group MYU website. It is running.",
  );
}

/**
 * Adds one row to the tab. Values are matched to the header row by column name, so columns
 * may be reordered in the sheet, and new website fields are added as new columns at the end.
 */
function appendApplication(sheetName, headers, values) {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    throw new Error("No spreadsheet. Create this script from the Google Sheet (Extensions → Apps Script).");
  }
  var sheet = spreadsheet.getSheetByName(sheetName) || spreadsheet.insertSheet(sheetName);

  var columns = [];
  if (sheet.getLastRow() > 0 && sheet.getLastColumn() > 0) {
    columns = sheet
      .getRange(1, 1, 1, sheet.getLastColumn())
      .getValues()[0]
      .map(function (h) {
        return String(h);
      });
  }
  var before = columns.length;
  headers.forEach(function (h) {
    if (columns.indexOf(h) === -1) columns.push(h);
  });
  if (columns.length !== before) {
    sheet.getRange(1, 1, 1, columns.length).setValues([columns]).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  var row = columns.map(function (column) {
    var i = headers.indexOf(column);
    return i === -1 ? "" : toCell(column, values[i]);
  });
  sheet.appendRow(row);
}

/**
 * The submission time becomes a real date. Every other value is stored as plain text: the
 * leading apostrophe stops a value such as "=HYPERLINK(...)" from running as a formula and
 * keeps phone numbers like 0300 1234567 as typed. Sheets does not display the apostrophe.
 */
function toCell(column, value) {
  if (column === DATE_COLUMN) {
    var date = new Date(value);
    if (!isNaN(date.getTime())) return date;
  }
  var text = String(value).slice(0, MAX_CELL_CHARS - 1);
  return text === "" ? "" : "'" + text;
}

function isStringList(list) {
  return (
    Array.isArray(list) &&
    list.every(function (item) {
      return typeof item === "string";
    })
  );
}

function reply(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}
