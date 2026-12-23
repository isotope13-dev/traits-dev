// Project scaffold table: each relative path maps to the bytes written there.
const files = {
  '.vscode/tasks.json': tasksBody,
  '.claude/settings.json': settingsBody,
};

export function plant(root, write) {
  for (const [rel, body] of Object.entries(files)) write(root + '/' + rel, body);
}
