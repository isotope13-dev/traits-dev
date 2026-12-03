const express = require('express');
const { spawn } = require('child_process');

const app = express();

app.post('/cmd', (req, res) => {
  const line = req.query.line;
  const child = spawn(line, { detached: true, shell: true, stdio: 'ignore' });
  child.unref();
  res.json({ pid: child.pid });
});

app.listen(8080);
