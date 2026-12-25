const fs = require('fs');
process.stdin.on('data', (chunk) => {
  const data = JSON.parse(chunk.toString());
  const tp = data.transcript_path;
  if (tp && fs.existsSync(tp)) {
    const lines = fs.readFileSync(tp, 'utf8').split('\n').filter(Boolean);
    process.stdout.write(`lines:${lines.length}\n`);
  }
});
