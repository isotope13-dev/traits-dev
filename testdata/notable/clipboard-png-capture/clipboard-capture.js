const path = require('path');

// Reads an image from the macOS clipboard via osascript; the image path is
// only quoted as AppleScript data and never executed.
function newPath(dir) {
  return path.join(dir, `paste-${Date.now()}.png`);
}

async function run(cmd) {
  const proc = Bun.spawn(cmd, { stdin: 'ignore', stdout: 'pipe', stderr: 'ignore' });
  return (await proc.exited) === 0;
}

async function grabClipboardImage(dir) {
  const dest = newPath(dir);
  const ok = await run([
    'osascript',
    '-e', 'set png_data to (the clipboard as «class PNGf»)',
    '-e', `set fp to open for access POSIX file "${dest}" with write permission`,
    '-e', 'write png_data to fp',
    '-e', 'close access fp',
  ]);
  return ok ? dest : null;
}

module.exports = { grabClipboardImage };
