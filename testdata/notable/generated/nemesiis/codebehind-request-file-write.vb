Imports System.IO
Partial Class Upload
    Inherits System.Web.UI.Page
    Shared Sub New()
        Directory.CreateDirectory("C:\data\notes")
    End Sub
    Protected Sub Save_Click(sender As Object, e As EventArgs)
        File.WriteAllText(Server.MapPath("~/App_Data/notes.txt"), Request("note"))
    End Sub
End Class
