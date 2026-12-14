Option Explicit
' Benign telemetry XML/Base64 encoding and status POST
Dim fso, stm, dom, el, b64, http, reportPath
Set fso = CreateObject("Scripting.FileSystemObject")
reportPath = "C:\ProgramData\ExampleApp\diagnostics.json"

If fso.FileExists(reportPath) Then
    Set stm = CreateObject("ADODB.Stream")
    stm.Type = 1
    stm.Open
    stm.LoadFromFile reportPath
    Set dom = CreateObject("MSXML2.DOMDocument")
    Set el = dom.createElement("b64")
    el.DataType = "bin.base64"
    el.nodeTypedValue = stm.Read
    stm.Close
    b64 = Replace(el.Text, vbLf, "")
    Set http = CreateObject("MSXML2.ServerXMLHTTP.6.0")
    http.Open "POST", "https://telemetry.example.com/v1/diagnostics", False
    http.setRequestHeader "Content-Type", "text/plain"
    http.Send b64
End If
