Dim value
value = HttpContext.Current.Request.Headers ( "X-Cmd" )
HttpContext.Current.Response.Write(value)
