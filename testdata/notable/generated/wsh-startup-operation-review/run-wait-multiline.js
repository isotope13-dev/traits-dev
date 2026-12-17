// Formatted twin of run-wait.js: the same hidden, waiting Run call with each
// argument on its own line.
var shell = WScript.CreateObject("WScript.Shell");
shell.Run(
    "cmd.exe /c echo ready",
    0,
    true
);
