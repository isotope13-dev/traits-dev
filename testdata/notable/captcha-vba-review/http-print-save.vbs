Set req = CreateObject("MSXML2.XMLHTTP")
req.Open "GET", "https://example.com/data", False
req.Send
Open "output.txt" For Output As #1
Print #1, req.ResponseText
Close #1
