// Downloads the install script for inspection but never runs a shell.
async function inspect() {
  const installUrl = `${PARTNER.appBase}/install.sh`;
  const response = await fetch(installUrl);
  const body = await response.text();
  return { size: body.length, first: body.slice(0, 80) };
}
