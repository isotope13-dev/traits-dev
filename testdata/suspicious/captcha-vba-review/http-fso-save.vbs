Set req = CreateObject("MSXML2.XMLHTTP")
req.Open "GET", "https://example.com/data", False
req.Send
Set fso = CreateObject("Scripting.FileSystemObject")
Set output = fso.CreateTextFile("output.txt")
output.Write req.ResponseText
output.Close
