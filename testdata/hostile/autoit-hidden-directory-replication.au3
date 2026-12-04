; Synthetic control: the branch is never entered.
If False Then
  $drives = DriveGetDrive("removable")
  $search = FileFindFirstFile($root & "\\*")
  $name = FileFindNextFile($search)
  $bytes = FileRead($source)
  FileWrite($target, $bytes)
  CopyStub(@ScriptFullPath, $root & $name & ".exe")
  FileSetAttrib($root & $name, "+RSH")
EndIf
