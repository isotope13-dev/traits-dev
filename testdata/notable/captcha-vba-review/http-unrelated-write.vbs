Public Sub WriteFile()
Open "sandbox\out.txt" For Output As #1
Print #1, "hello"
Close #1
End Sub
Public Function DoHttp() As String
Set req = CreateObject("MSXML2.XMLHTTP")
req.Open "GET", "https://example.com/data", False
req.Send
DoHttp = CStr(req.Status) & ":" & req.ResponseText
End Function
