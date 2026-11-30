export async function install(spec) {
  return runCommand("openclaw", ["plugins", "install", spec]);
}
