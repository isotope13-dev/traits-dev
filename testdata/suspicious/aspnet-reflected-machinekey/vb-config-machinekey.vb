Imports System.Web
Imports System.Web.Configuration

Public Class ConfigCheck
    Public Shared Sub ShowKeys(ByVal resp As HttpResponse)
        Dim cfg As MachineKeySection = CType(WebConfigurationManager.GetSection("system.web/machineKey"), MachineKeySection)
        resp.Write(cfg.ValidationKey)
    End Sub
End Class
