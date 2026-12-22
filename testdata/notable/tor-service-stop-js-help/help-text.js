const HELP = 'Stop your old Tor first: run wsl -u root service tor stop .';
console.log(HELP);
// deployment notes only
const panel = document.getElementById('message');
panel.textContent = HELP;
