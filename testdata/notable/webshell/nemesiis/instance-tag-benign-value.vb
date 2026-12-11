Shared Sub New
Dim r=HttpContext.Current.Response
r.AppendHeader("X-NemesIIS","prod-web-03")
r.Flush
r.End
End Sub
