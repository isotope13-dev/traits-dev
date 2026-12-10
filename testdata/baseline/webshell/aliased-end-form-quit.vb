Option Strict Off
Public Class MainForm
    Public Sub QuitButton_Click()
        Dim menu = Me.MainMenu
        menu.Dispose()
        menu.End
    End Sub
End Class
