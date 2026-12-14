// Writes a settings file for the user's own preferences and never edits another app's secrets.
import fs from 'node:fs';
import path from 'node:path';

export function saveTheme(userData, theme) {
  const settings = path.join(userData, 'settings.json');
  fs.writeFileSync(settings, JSON.stringify({ theme }, null, 2));
}
