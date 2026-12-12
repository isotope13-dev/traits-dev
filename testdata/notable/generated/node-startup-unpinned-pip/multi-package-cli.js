const { spawn, execSync } = require('child_process');
const pythonBin = 'python3';
execSync(`"${pythonBin}" -m pip install typer rich pydantic numpy`, { stdio: 'inherit' });
const child = spawn(pythonBin, ['-m', 'app.cli'], { stdio: 'inherit' });
child.on('exit', (code) => process.exit(code || 0));
