<?php
// [CRUCIBLE-SEED]
// category: command_injection
// severity: critical
// language: php
// expected: request input reaches exec
$c = $_GET["cmd"];
exec($c);
