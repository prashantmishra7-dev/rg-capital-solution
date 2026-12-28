/**
 * RG Capital Solution: customer reviews in a Google Sheet.
 *
 * Paste this whole file into Extensions > Apps Script of your reviews sheet.
 * Full setup steps: docs/google-sheet-reviews/README.md
 *
 * - The website sends each new review here (doPost). It is added as a new row,
 *   and you get an email.
 * - Tick "Approved" on a row to publish it. The website asks for approved
 *   reviews (doGet) every few minutes and shows them.
 * - Only public details are ever sent back to the website: never the mobile
 *   number or the full name.
 *
 * Script properties (Project Settings > Script properties):
 *   TOKEN         the same long random text as REVIEWS_SCRIPT_TOKEN in Vercel
 *   NOTIFY_EMAIL  where to send "new review" emails (optional; defaults to your Google account)
 */

var SHEET_NAME = "Reviews";
var HEADERS = [
  "Approved",
  "Submitted at",
  "Reference",
  "Rating",
  "Review",
  "Shown as",
  "City",
  "Loan",
  "Full name (private)",
  "Mobile (private)",
  "Consent to publish",
];
var COL = {
  approved: 1,
  submittedAt: 2,
  reference: 3,
  rating: 4,
  review: 5,
  shownAs: 6,
  city: 7,
  loan: 8,
  fullName: 9,
  mobile: 10,
  consent: 11,
};

/** Run once from the Apps Script editor: creates the "Reviews" tab with its headings and tick boxes. */
function setup() {
  var sheet = getSheet_();
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight("bold").setBackground("#E6F5F2");
  sheet.setFrozenRows(1);
  sheet.setColumnWidth(COL.review, 420);
  sheet.getRange(2, COL.review, sheet.getMaxRows() - 1, 1).setWrap(true);
  sheet.getRange(2, COL.approved, sheet.getMaxRows() - 1, 1).insertCheckboxes();
  if (!PropertiesService.getScriptProperties().getProperty("TOKEN")) {
    throw new Error("Add the TOKEN script property first (Project Settings > Script properties).");
  }
}

/** New review from the website. */
function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!validToken_(data.token)) return json_({ ok: false, error: "unauthorised" });

    var rating = Number(data.rating);
    var review = text_(data.review, 1000);
    if (!(rating >= 1 && rating <= 5) || review.length < 20) return json_({ ok: false, error: "invalid" });

    var row = [];
    row[COL.approved - 1] = false;
    row[COL.submittedAt - 1] = new Date();
    row[COL.reference - 1] = safe_(text_(data.reference, 40));
    row[COL.rating - 1] = Math.round(rating);
    row[COL.review - 1] = safe_(review);
    row[COL.shownAs - 1] = safe_(text_(data.shownAs, 60));
    row[COL.city - 1] = safe_(text_(data.city, 40));
    row[COL.loan - 1] = safe_(text_(data.loan, 80));
    row[COL.fullName - 1] = safe_(text_(data.name, 60));
    row[COL.mobile - 1] = safe_(text_(data.mobile, 20));
    row[COL.consent - 1] = data.consent === true ? "Yes" : "No";

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = getSheet_();
      sheet.appendRow(row);
      sheet.getRange(sheet.getLastRow(), COL.approved).insertCheckboxes();
    } finally {
      lock.releaseLock();
    }
    notify_(row);
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: "server" });
  }
}

/** Approved reviews for the website, newest first. Public details only. */
function doGet(e) {
  if (!validToken_(e && e.parameter && e.parameter.token)) return json_({ ok: false, error: "unauthorised" });
  var sheet = getSheet_();
  var last = sheet.getLastRow();
  var reviews = [];
  if (last >= 2) {
    var values = sheet.getRange(2, 1, last - 1, HEADERS.length).getValues();
    for (var i = values.length - 1; i >= 0; i--) {
      var v = values[i];
      if (!isApproved_(v[COL.approved - 1])) continue;
      var submitted = v[COL.submittedAt - 1];
      reviews.push({
        reference: String(v[COL.reference - 1] || "row-" + (i + 2)),
        rating: Number(v[COL.rating - 1]) || null,
        quote: String(v[COL.review - 1] || ""),
        name: String(v[COL.shownAs - 1] || ""),
        city: String(v[COL.city - 1] || ""),
        loan: String(v[COL.loan - 1] || ""),
        submittedAt: submitted instanceof Date ? submitted.toISOString() : String(submitted || ""),
      });
    }
  }
  return json_({ ok: true, reviews: reviews });
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
}

function validToken_(token) {
  var expected = PropertiesService.getScriptProperties().getProperty("TOKEN");
  return Boolean(expected) && typeof token === "string" && token === expected;
}

function isApproved_(value) {
  if (value === true) return true;
  var s = String(value).trim().toLowerCase();
  return s === "yes" || s === "y" || s === "true";
}

function text_(value, max) {
  return String(value == null ? "" : value).trim().slice(0, max);
}

/** Stops text that starts with = + - or @ from being treated as a spreadsheet formula. */
function safe_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function notify_(row) {
  try {
    var to = PropertiesService.getScriptProperties().getProperty("NOTIFY_EMAIL") || Session.getEffectiveUser().getEmail();
    if (!to) return;
    var stars = new Array(row[COL.rating - 1] + 1).join("★");
    MailApp.sendEmail({
      to: to,
      subject: "New website review " + row[COL.reference - 1] + ": " + row[COL.rating - 1] + " stars from " + row[COL.fullName - 1],
      body: [
        "A customer has written a review on the website.",
        "",
        "Rating: " + stars + " (" + row[COL.rating - 1] + " out of 5)",
        "Name: " + row[COL.fullName - 1] + " (shown as " + row[COL.shownAs - 1] + ")",
        "City: " + (row[COL.city - 1] || "Not given"),
        "Loan: " + row[COL.loan - 1],
        "Mobile (not published): " + row[COL.mobile - 1],
        "",
        "Review:",
        row[COL.review - 1],
        "",
        "To publish it, open the sheet and tick Approved on its row. It appears on the website within about 5 minutes:",
        SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      ].join("\n"),
    });
  } catch (err) {
    console.error("Notification email failed", err);
  }
}
