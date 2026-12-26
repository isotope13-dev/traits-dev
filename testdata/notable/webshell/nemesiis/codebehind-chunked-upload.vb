Imports System.IO
Imports System.Net.Http
Imports System.Windows.Markup

Partial Class NoteUpload
    Inherits System.Web.UI.Page

    Private Shared ReadOnly Client As New HttpClient()

    Shared Sub New()
        Directory.CreateDirectory("C:\data\notes")
    End Sub

    Protected Sub Save_Click(sender As Object, e As EventArgs)
        Dim part = Convert.FromBase64String(Request.Form("part"))
        Using target As New FileStream(Server.MapPath("~/App_Data/notes.dat"), FileMode.Append)
            target.Write(part, 0, part.Length)
        End Using
    End Sub

    Protected Sub Logo_Click(sender As Object, e As EventArgs)
        Dim logo = Client.GetByteArrayAsync("https://portal.example.com/logo.png").Result
        File.WriteAllBytes(Server.MapPath("~/images/logo.png"), logo)
    End Sub

    Protected Sub Theme_Click(sender As Object, e As EventArgs)
        Dim theme = XamlReader.Parse(File.ReadAllText(Server.MapPath("~/App_Data/theme.xaml")))
    End Sub
End Class
