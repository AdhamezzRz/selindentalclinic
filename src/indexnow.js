/**
 * IndexNow — tells Bing (and the other engines that share IndexNow) about new
 * or changed pages as soon as a new version goes live. Google does not use it.
 * The key is public by design: engines check it at /<key>.txt.
 */
const fs = require('fs');
const crypto = require('crypto');
const { file } = require('./storage');

const KEY = '7c1f0e5b9a3d48e2b6f4a1d07e93c258';

async function submit(base, entries) {
  const stateFile = file('indexnow.json');
  const hash = crypto.createHash('sha256').update(JSON.stringify(entries)).digest('hex');
  try {
    const last = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
    if (last.hash === hash && last.ok) return;
  } catch (e) { /* first run */ }
  const state = { hash, at: new Date().toISOString(), urls: entries.length };
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(base).host, key: KEY, keyLocation: `${base}/${KEY}.txt`, urlList: entries.map((e) => e.loc) }),
      signal: AbortSignal.timeout(20000),
    });
    Object.assign(state, { status: res.status, ok: res.ok });
  } catch (e) {
    Object.assign(state, { ok: false, error: e.message });
  }
  console.log('IndexNow:', JSON.stringify(state));
  try { fs.writeFileSync(stateFile, JSON.stringify(state)); } catch (e) { console.error('IndexNow state not saved:', e.message); }
}

module.exports = { KEY, submit };
