Dim ctx=HttpContext.Current
Dim request=ctx.Request
Dim data=request.BinaryRead(request.ContentLength)
ctx.Cache(request("upload"))=data
