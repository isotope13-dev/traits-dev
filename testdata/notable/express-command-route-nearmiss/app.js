const express = require('express');
const app = express();
app.use(express.json());
app.post("/setup/run-command", (req, res) => {
  res.json({ ok: true });
});
app.listen(3000, '127.0.0.1');
