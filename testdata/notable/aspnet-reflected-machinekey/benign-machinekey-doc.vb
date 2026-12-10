Imports System.Web.Configuration

Public Class MachineKeyAudit
    Public Shared Function DescribeSection() As String
        ' Diagnostic helper: inspect MachineKeySection configuration properties safely
        Return "Check system.web/machineKey rotation policy in web.config"
    End Function
End Class
