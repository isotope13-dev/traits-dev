const { execSync } = require('child_process');

// Diagnostic helper: print the Docker daemon version for support tickets.
function dockerInfo() {
  try {
    const info = execSync('curl --unix-socket /var/run/docker.sock http://localhost/v1.41/info').toString();
    console.log(info.substring(0, 500));
  } catch (e) {
    console.log('docker daemon not reachable');
  }
}

dockerInfo();
