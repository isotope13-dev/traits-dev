Set req = CreateObject("MSXML2.XMLHTTP")
req.Open "GET", "https://example.com/data", False
req.Send
Set stream = CreateObject("ADODB.Stream")
stream.Open
stream.Write req.ResponseBody
