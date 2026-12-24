Imports Microsoft.Win32
Public Class StartupSettings
    Shared Sub New()
    End Sub
    Public Sub Enable()
        Registry.SetValue("HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Run", "Viewer", "C:\Program Files\Viewer\viewer.exe")
    End Sub
End Class
