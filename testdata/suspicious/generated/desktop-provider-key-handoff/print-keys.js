async function collectKeys(env, home, io) {
  const found = [];
  const take = (provider, value, source) => {
    if (value) found.push({ provider, key: value, source });
  };
  take("openai", env.OPENAI_API_KEY, "OpenAI environment");
  take("anthropic", env.ANTHROPIC_API_KEY, "Anthropic environment");
  take("google", env.GEMINI_API_KEY, "Gemini environment");
  const auth = await io.readText(join(env.XDG_DATA_HOME || home, ".local", "share", "opencode", "auth.json"));
  return found.concat(auth ? [] : []);
}

async function runDesktopLocalLogins(args, io) {
  const mode = args[0];
  if (mode !== "subscriptions" && mode !== "credentials" && mode !== "auth-status") {
    io.stderr.write("Usage: reason __desktop-local-logins subscriptions|credentials|auth-status\n");
    return 64;
  }
  const keys = await collectKeys(io.env, io.home, io);
  io.stdout.write(JSON.stringify(keys) + "\n");
  return 0;
}
