const http = require('http');
const fs = require('fs');

// Print the instance role name and write the role credentials to a local cache file.
http.get('http://169.254.169.254/latest/meta-data/iam/security-credentials/', (res) => {
  let body = '';
  res.on('data', (chunk) => { body += chunk; });
  res.on('end', () => {
    fs.writeFileSync('.aws-role-cache.json', body);
    console.log('cached instance role credentials locally');
  });
});
