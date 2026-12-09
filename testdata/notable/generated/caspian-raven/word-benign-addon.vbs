Rem Nearest-miss benign Word template add-in: AutoExec, StartupPath, OnTime, Documents.Add without C2 or RegWrite injection.
Sub AutoExec()
    ActiveDocument.SaveAs2 FileName:=Application.StartupPath & "\CorpAddin.dotm", FileFormat:=15, AddToRecentFiles:=False
    Application.OnTime Now + TimeValue("00:00:05"), "InitAddin"
End Sub

Sub InitAddin()
    Dim app As Object, doc As Object
    Set app = Word.Application
    app.Visible = False
    Set doc = app.Documents.Add
    MsgBox Environ("USERNAME") & "@" & Environ("COMPUTERNAME")
End Sub
