Shared Sub New
Dim r=HttpContext.Current.Response
r.AppendHeader("X-NemesIIS","9cc22b8f")
r.Flush
r.End
End Sub
