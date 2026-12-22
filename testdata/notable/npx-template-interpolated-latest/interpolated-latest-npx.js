const { execSync } = require('child_process');
function add(name) { execSync(`npx -y @tidyfactor/${name}@latest add-skill`, { stdio: 'ignore' }); }
