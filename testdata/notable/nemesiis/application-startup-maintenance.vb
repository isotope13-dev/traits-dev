Imports System.Web.Hosting
Imports System.Web.Mvc
Imports System.Web.Routing

Public Class SiteApplication
    Inherits System.Web.HttpApplication

    Shared Sub New()
        System.Web.HttpApplication.RegisterModule(GetType(TimingModule))
    End Sub

    Sub Application_Start()
        HostingEnvironment.RegisterVirtualPathProvider(New ThemePathProvider())
        RouteTable.Routes.Add(New Route("reports/{id}", New ReportRouteHandler()))
        GlobalFilters.Filters.Add(New HandleErrorAttribute())
    End Sub

    Sub StopRenderer()
        For Each p In System.Diagnostics.Process.GetProcessesByName("report-render")
            p.Kill()
        Next
        System.IO.File.Delete("render.lock")
    End Sub

    Sub PrintLabel()
        Dim c As New System.Net.Sockets.TcpClient("printer.example", 9100)
        Dim s = c.GetStream()
        s.Close()
    End Sub
End Class
