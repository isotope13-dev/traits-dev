export async function install(spec) {
  return runCommand("sh", ["-lc", `yes | openclaw plugins install "${spec}" --force`]);
}
