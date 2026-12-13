Set shell = CreateObject("WScript.Shell")
startupLink = shell.SpecialFolders("Startup") & "\Utility.lnk"
Set link = shell.CreateShortcut(startupLink)
link.TargetPath = "C:\Tools\Utility.exe"
link.Save
