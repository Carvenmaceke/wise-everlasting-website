/**
 * Wise Everlasting — order book
 * Paste this into Extensions > Apps Script of a Google Sheet, then deploy as a Web app
 * (Execute as: Me, Who has access: Anyone). See SETUP.md.
 *
 * - The website POSTs every new order here; it is added to the "Orders" tab.
 * - Change an order's Status in the sheet (dropdown) and customers see it on the website.
 * - Customers looking up an order only get its status, items, delivery method and dates —
 *   never the name, phone, email or address.
 */

const SHEET_NAME = 'Orders';
const HEADERS = ['Order number', 'Placed', 'Status', 'Last update', 'Items', 'Total (R)',
                 'Delivery', 'Deliver to', 'Name', 'Phone', 'Email', 'Notes'];
const STATUSES = ['Awaiting payment', 'Paid', 'Printing', 'Ready for collection',
                  'Sent to PEP store', 'Out for delivery', 'Completed', 'Cancelled'];

function getSheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function clean_(v, max) {
  // Stop formulas being injected into the sheet and keep cells short.
  let s = String(v == null ? '' : v).slice(0, max || 255);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

/** New order from the website. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ref = clean_(d.ref, 30).toUpperCase();
    if (!/^WE-[0-9]{6}-[A-Z0-9]{4,8}$/.test(ref)) return json_({ ok: false, error: 'bad ref' });
    const sh = getSheet_();
    if (findRow_(sh, ref)) return json_({ ok: true, duplicate: true });
    const now = new Date();
    sh.appendRow([ref, now, 'Awaiting payment', now, clean_(d.items), Number(d.total) || 0,
                  clean_(d.ship, 60), clean_(d.to), clean_(d.name, 80), clean_(d.phone, 30),
                  clean_(d.email, 120), clean_(d.notes)]);
    const statusCell = sh.getRange(sh.getLastRow(), 3);
    statusCell.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Status lookup: ?ref=WE-XXXXXX-XXXXXX */
function doGet(e) {
  const ref = String((e.parameter && e.parameter.ref) || '').trim().toUpperCase();
  if (!ref) return json_({ found: false });
  const sh = getSheet_();
  const row = findRow_(sh, ref);
  if (!row) return json_({ found: false });
  const v = sh.getRange(row, 1, 1, HEADERS.length).getValues()[0];
  return json_({
    found: true, ref: v[0], date: v[1], status: v[2], updated: v[3],
    items: v[4], ship: v[6]
  });
}

function findRow_(sh, ref) {
  const last = sh.getLastRow();
  if (last < 2) return 0;
  const refs = sh.getRange(2, 1, last - 1, 1).getValues();
  for (let i = refs.length - 1; i >= 0; i--) if (String(refs[i][0]).toUpperCase() === ref) return i + 2;
  return 0;
}

/** Fills in "Last update" whenever the owner changes a Status by hand. */
function onEdit(e) {
  const r = e.range;
  if (r.getSheet().getName() === SHEET_NAME && r.getColumn() === 3 && r.getRow() > 1) {
    r.getSheet().getRange(r.getRow(), 4).setValue(new Date());
  }
}
