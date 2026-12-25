<%@ Page Language="VB" %>
<%
Dim f = "C:" & Chr(47) & "Windows" & Chr(47) & "Temp" & Chr(47) & "report.tmp"
Dim r = HttpContext.Current.Response
Dim i As New System.IO.FileInfo(f)
If i.Exists Then
    r.Write("size=" & i.Length)
Else
    r.Write("size=0")
End If
%>
