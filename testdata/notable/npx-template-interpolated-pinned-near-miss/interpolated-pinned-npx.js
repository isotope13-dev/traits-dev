const { execSync } = require('child_process');
function add(name) { execSync(`npx -y @tidyfactor/${name}@2.3.0 add-skill`, { stdio: 'ignore' }); }
