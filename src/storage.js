/**
 * Where the server keeps files that must survive a redeploy (bookings, IndexNow state).
 *
 * Hostinger builds every deploy into a new folder (…/hbuilds/versions/<id>/nodejs),
 * so anything written next to the code is left behind. There we use
 * domains/<domain>/selin-data instead: outside public_html, never web-accessible.
 * Override with the DATA_DIR environment variable.
 */
const fs = require('fs');
const path = require('path');

const LOCAL = path.join(__dirname, '..', 'data');
const hosted = __dirname.match(/^(.*\/domains\/[^/]+)\/hbuilds\//);

function usable(dir) {
  try {
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    fs.accessSync(dir, fs.constants.W_OK);
    return true;
  } catch (e) {
    console.error(`Storage folder ${dir} is not usable (${e.code}).`);
    return false;
  }
}

const DATA_DIR = [process.env.DATA_DIR, hosted && path.join(hosted[1], 'selin-data')].filter(Boolean).find(usable) || LOCAL;
if (DATA_DIR === LOCAL) usable(LOCAL);

const file = (name) => path.join(DATA_DIR, name);

/** Copy bookings saved by earlier deploys into permanent storage (safe to run on every start). */
function importOldBookings() {
  if (!hosted || DATA_DIR === LOCAL) return;
  const versions = path.join(hosted[1], 'hbuilds', 'versions');
  const target = file('bookings.ndjson');
  const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean) : []);
  try {
    const known = new Set(read(target));
    const missing = fs.readdirSync(versions)
      .flatMap((v) => read(path.join(versions, v, 'nodejs', 'data', 'bookings.ndjson')))
      .filter((line) => !known.has(line) && known.add(line));
    if (missing.length) {
      fs.appendFileSync(target, missing.join('\n') + '\n', { encoding: 'utf8', mode: 0o600 });
      console.log(`Imported ${missing.length} booking(s) from earlier deploys.`);
    }
  } catch (e) {
    console.error('Booking import failed:', e.message);
  }
}

module.exports = { DATA_DIR, file, importOldBookings, isHosted: Boolean(hosted) };
