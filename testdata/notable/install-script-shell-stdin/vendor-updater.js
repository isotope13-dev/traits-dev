// Updater: fetch vendor install script and run it through bash stdin.
async function upgrade(target) {
  const installUrl = `${PARTNER.appBase}/install.sh`;
  const response = await fetch(installUrl);
  const body = await response.text();
  const bodyBytes = new TextEncoder().encode(body);
  const proc = ChildProcess.make("bash", [], {
    stdin: Stream.make(bodyBytes),
    env: { VERSION: target },
  });
  return proc;
}
