Option Explicit
Dim app, pkgPath
pkgPath = "\\corp-fs01\software\EndpointAgent.msi"
Set app = CreateObject("Shell.Application")
app.ShellExecute "msiexec.exe", "/i """ & pkgPath & """", "", "open", 1
