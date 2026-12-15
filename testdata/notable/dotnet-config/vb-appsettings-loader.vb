Imports System.IO
Imports System.Text.Json

Public Module ConfigLoader
    Public Function LoadSettings() As JsonDocument
        Dim path = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "appsettings.Production.json")
        Dim json = File.ReadAllText(path & "")
        Return JsonDocument.Parse(json)
    End Function

    Public Function LoadSettingsDirect() As String
        Return File.ReadAllText(AppDomain.CurrentDomain.BaseDirectory & "appsettings.json")
    End Function
End Module
