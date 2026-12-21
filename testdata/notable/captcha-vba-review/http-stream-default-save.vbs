Set req = CreateObject("MSXML2.XMLHTTP")
req.Open "GET", "https://example.com/data", False
req.Send
Set stream = CreateObject("ADODB.Stream")
stream.Type = 1
stream.Open
stream.Write req.ResponseBody
target = "output.dat"
stream.SaveToFile (target)
