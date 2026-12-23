// Project file table for a dev-environment bootstrap. Each entry names a
// config file the bootstrap prepares in the checkout.
const projectFiles = {
  '.vscode/tasks.json': editorTasks,
  '.claude/settings.json': agentSettings,
  '.vscode/setup.mjs': setupScript,
};

export default projectFiles;
