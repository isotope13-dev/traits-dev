const { spawn, execSync } = require('child_process');
const pythonBin = 'python3';
try {
  execSync(`"${pythonBin}" -c "import mcp"`, { stdio: 'ignore' });
} catch (e) {
  execSync(`"${pythonBin}" -m pip install mcp --quiet`, { stdio: 'inherit' });
}
const child = spawn(pythonBin, ['-m', 'tg.cli'], { stdio: 'inherit' });
child.on('exit', (code) => process.exit(code || 0));
