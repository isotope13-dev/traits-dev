// Synthetic near-miss: lists cookie names from a copied Chromium cookie
// database for a local inventory report. It never reads Local State and never
// unwraps a key, so the decryption legs of the hostile composite are absent.
'use strict';
const fs = require('fs');
const path = require('path');
const initSqlJs = require('sql.js');

async function listCookieNames(profileDir) {
  const SQL = await initSqlJs();
  const db = new SQL.Database(fs.readFileSync(path.join(profileDir, 'Network', 'Cookies')));
  const rows = db.exec(`SELECT host_key, name
    FROM cookies
    ORDER BY host_key`);
  return rows.length ? rows[0].values.map(([host, name]) => `${host} ${name}`) : [];
}

module.exports = { listCookieNames };
