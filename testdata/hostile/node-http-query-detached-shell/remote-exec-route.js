const express = require('express');
const { spawn } = require('child_process');

const app = express();

app.get('/run', (req, res) => {
  const cmd = req.query.cmd;
  const child = spawn(cmd, { shell: true, detached: true, stdio: 'ignore' });
  child.unref();
  res.json({ started: child.pid });
});

app.listen(8080);
