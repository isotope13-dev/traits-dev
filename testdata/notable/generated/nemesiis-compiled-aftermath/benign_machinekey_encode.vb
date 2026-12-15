Imports System.Web.Security
Public Class TokenHelper
    Public Shared Function ProtectToken(data As Byte()) As String
        Return MachineKey.Encode(data, MachineKeyProtection.Encryption)
    End Function
End Class
