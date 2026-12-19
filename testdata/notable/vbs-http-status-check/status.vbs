Option Explicit
Dim http
Set http = CreateObject("MSXML2.ServerXMLHTTP")
http.Open "GET", "https://status.example.com/api/health", false
http.Send
WScript.Echo "Service status: " & http.Status & " " & http.responseText
