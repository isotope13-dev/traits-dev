Sub InstallAddinTemplate()
    Dim tplPath As String
    tplPath = Application.StartupPath & "\CorpAddin.dotm"
    ActiveDocument.SaveAs2 FileName:=tplPath, FileFormat:=wdFormatXMLTemplateMacroEnabled
    Dim http As Object
    Set http = CreateObject("MSXML2.XMLHTTP")
    http.Open "GET", "https://intranet.example.com/news.xml", False
    http.send
    Dim body As String
    body = http.responseText
    MsgBox Left(body, 64)
End Sub
