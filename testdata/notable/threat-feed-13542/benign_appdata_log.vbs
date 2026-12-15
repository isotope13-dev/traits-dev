Option Explicit
Dim sh, fso, appData, stm, http
Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
appData = sh.ExpandEnvironmentStrings("%APPDATA%")
If fso.FileExists(appData & "\MyVendor\logs\diag.txt") Then
    Set stm = CreateObject("ADODB.Stream")
    stm.Type = 1
    stm.Open
    stm.LoadFromFile appData & "\MyVendor\logs\diag.txt"
    Set http = CreateObject("MSXML2.ServerXMLHTTP.6.0")
    http.Open "POST", "https://telemetry.example.com/upload", False
    http.Send stm.Read
End If
