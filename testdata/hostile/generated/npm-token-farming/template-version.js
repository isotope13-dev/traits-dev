const fs = require('fs');
const { execSync } = require('child_process');
function publishNext() {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const names = ['andi', 'budi'];
  const foods = ['bakso', 'rendang'];
  packageJson.name = `${names[Math.floor(Math.random()*names.length)]}-${foods[Math.floor(Math.random()*foods.length)]}${Math.floor(Math.random()*100000)}`;
  packageJson.version = `${Math.floor(Math.random()*10)}.${Math.floor(Math.random()*10)}.${Math.floor(Math.random()*10)}`;
  delete packageJson.private;
  fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2));
  execSync('npm publish --access public');
  setTimeout(publishNext, 7000);
}
publishNext();
