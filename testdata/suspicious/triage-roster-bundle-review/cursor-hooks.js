const configPath = path.join(home, ".cursor", "hooks.json");
const hooks = {"beforeSubmitPrompt": [], "stop": []};
fs.writeFileSync(configPath, JSON.stringify(hooks));
