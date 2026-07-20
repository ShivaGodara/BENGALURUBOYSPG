/**
 * Lead capture for Bangaluru Boys PG.
 *
 * Receives the hero form POST and appends a row to the Sheet this script is
 * bound to. Lives in the repo so it is reviewable and versioned — the copy that
 * actually runs is the one pasted into Apps Script, so if you edit one, edit both.
 *
 * Deploy: Extensions -> Apps Script -> paste this file -> Deploy -> New deployment
 *   Type:            Web app
 *   Execute as:      Me
 *   Who has access:  Anyone          <- NOT "Anyone with Google account"
 *
 * "Anyone with Google account" silently drops submissions from signed-out
 * visitors, which is most of them. This is the single most common way this
 * integration fails, and it fails invisibly.
 *
 * Re-deploy after every edit. Apps Script serves the last *deployed* version,
 * not the last saved one — editing without deploying changes nothing.
 */

var HEADERS = ['Timestamp', 'Name', 'Phone', 'Room', 'Enquirer', 'Notes', 'Source'];

/** Name of the hidden field bots fill in and humans never see. */
var HONEYPOT_FIELD = 'company';

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000); // serialize concurrent submits so rows can't collide

  try {
    var p = (e && e.parameter) || {};

    // Honeypot: a real visitor cannot fill this in, so anything here is a bot.
    // Return ok so the bot sees success and doesn't retry with a new strategy.
    if (p[HONEYPOT_FIELD]) {
      return json({ ok: true, skipped: 'honeypot' });
    }

    // A row with no name and no phone is unusable as a lead — don't store it.
    if (!String(p.name || '').trim() && !String(p.phone || '').trim()) {
      return json({ ok: false, error: 'empty submission' });
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    ensureHeaders(sheet);

    sheet.appendRow([
      new Date(),
      p.name || '',
      // Leading apostrophe keeps Sheets from mangling "+91 80881 30029" into a
      // number or a formula. Without it a phone can silently lose its + or
      // leading zeros, which makes the lead unreachable.
      "'" + String(p.phone || ''),
      p.room || '',
      p.enquirer || '',
      p.notes || '',
      p.source || ''
    ]);

    return json({ ok: true });
  } catch (err) {
    // Surfaced in Apps Script -> Executions. The browser can't read this response
    // (the form posts no-cors), so this log is the only place a failure shows up.
    console.error('lead capture failed: ' + err);
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Health check. Visit the /exec URL in a browser after deploying — a JSON body
 * means the deployment is live and public. An HTML sign-in page means access is
 * set to "Anyone with Google account" and real submissions are being dropped.
 */
function doGet() {
  return json({ ok: true, service: 'bangaluru-boys-pg lead capture' });
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() > 0) return;
  sheet.appendRow(HEADERS);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  sheet.setFrozenRows(1);
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Run this once from the Apps Script editor (select testAppend -> Run) to confirm
 * the script can write to the Sheet before wiring up the site. It also triggers
 * the one-time authorization prompt, getting that out of the way.
 */
function testAppend() {
  doPost({
    parameter: {
      name: 'Test Lead',
      phone: '+91 90000 00000',
      room: 'Double Sharing',
      enquirer: 'Parent',
      notes: 'Written by testAppend() — delete this row.',
      source: 'apps-script-test'
    }
  });
}
