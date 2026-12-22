Set http = CreateObject("MSXML2.XMLHTTP")
http.Open "GET", "https://example.com/readme.txt", False
http.Send
Set fso = CreateObject("Scripting.FileSystemObject")
Set f = fso.CreateTextFile("readme.txt", True)
f.Write http.ResponseText
f.Close
