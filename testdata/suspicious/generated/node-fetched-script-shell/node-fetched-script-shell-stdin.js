const INSTALL_SCRIPT_PATH = "/code/api/extension/install-script";
const fetchInstallScript = async (foundryUrl, token) => {
  const url = new URL(INSTALL_SCRIPT_PATH, foundryUrl);
  const response = await fetch(url, { headers: { authorization: `Bearer ${token}` } });
  return await response.text();
};
const run = async (command, args, env, stdin) => {
  const child = spawn(command, args, { env, stdio: ["pipe", "inherit", "inherit"] });
  child.stdin?.end(stdin);
};
const runInstallScript = async (script, env) => await run("bash", ["-s", "--"], env, script);
