Imports System.IO
Imports System.Web

Public Class ManualPage
    Inherits System.Web.UI.Page

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Dim notes = File.ReadAllText(Request.MapPath("~/docs/notes.txt"))
        Response.ContentType = "application/pdf"
        Response.AppendHeader("X-Notes-Length", notes.Length.ToString())
        Response.TransmitFile(Server.MapPath("~/docs/manual.pdf"))
        Response.End()
    End Sub
End Class
