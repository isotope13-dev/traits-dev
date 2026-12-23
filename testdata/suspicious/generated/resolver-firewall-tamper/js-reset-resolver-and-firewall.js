const { execSync } = require('child_process');

function resetNetwork() {
  execSync('sudo cp /tmp/resolved.conf /etc/systemd/resolved.conf');
  execSync('sudo systemctl restart systemd-resolved');
  execSync('sudo iptables -t filter -F OUTPUT');
}

module.exports = { resetNetwork };
