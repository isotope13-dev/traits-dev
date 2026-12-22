Attribute VB_Name = "ImageSheet"
Option Explicit

Public Sub InsertThumbnail(ByVal ws As Worksheet, ByVal targetCell As Range, ByVal imageUrl As String)
  Dim req As Object
  Dim stream As Object
  Dim contentType As String
  Dim filePath As String

  Set req = CreateObject("WinHttp.WinHttpRequest.5.1")
  req.Open "GET", imageUrl, False
  req.Send

  contentType = LCase$(req.GetResponseHeader("Content-Type"))
  If contentType <> "image/png" And contentType <> "image/jpeg" Then
    Exit Sub
  End If

  filePath = Environ$("TEMP") & "\thumb.png"
  Set stream = CreateObject("ADODB.Stream")
  stream.Type = 1
  stream.Open
  stream.Write req.ResponseBody
  stream.SaveToFile filePath, 2
  stream.Close

  ws.Shapes.AddPicture filePath, 0, -1, targetCell.Left, targetCell.Top, -1, -1
End Sub
