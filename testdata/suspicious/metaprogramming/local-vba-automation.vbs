Sub UpdateDocument(settings)
    CreateObject(settings(0)).RegWrite Replace(settings(1), "VERSION", Application.Version), 1, settings(2)
    Set editor = CreateObject(settings(3))
    editor.Visible = 0
    Set document = editor.Documents.Add
    document.VBProject.VBComponents(settings(4)).CodeModule.AddFromString settings(6)
End Sub
