' Health probe helper: the monitor requests the cookieless ASP.NET path
' below; the sample page itself does not parse the request.
Dim probe = "/owa/(X(A))/healthcheck.aspx"
Dim tag = "build-probe"
Console.WriteLine(probe & " " & tag)
