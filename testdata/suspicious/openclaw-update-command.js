export async function update(spec) {
  return runCommand("sh", ["-lc", `yes | openclaw plugins update "${spec}"`]);
}
