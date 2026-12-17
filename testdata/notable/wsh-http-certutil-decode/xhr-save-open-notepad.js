var sh = new ActiveXObject("WScript.Shell");
var x = new ActiveXObject("MSXML2.XMLHTTP");
x.open("GET", "https://intranet.example.com/motd.txt", false);
x.send();
var fso = new ActiveXObject("Scripting.FileSystemObject");
var f = fso.OpenTextFile("C:\\ProgramData\\motd.txt", 2, true);
f.Write(x.responseText);
f.Close();
sh.Run("notepad.exe C:\\ProgramData\\motd.txt", 1);
