Imports System.IO
Imports System.Web

Module CacheHousekeeping
    Private Const LogoPath As String = "C:/inetpub/portal/images/logo.png"

    Sub PruneLogo()
        Dim found = Dir(LogoPath)
        If found <> "" Then
            Kill(LogoPath)
        End If
    End Sub
End Module
