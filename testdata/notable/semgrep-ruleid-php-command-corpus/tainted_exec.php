<?php
// Semgrep rule-pack fixture: ruleid marks the expected positive.
$par = $_GET['i'];
// ruleid: unsafe-exec
system($par);

// ok: unsafe-exec
$sanitized = escapeshellarg($par);
system($sanitized);
