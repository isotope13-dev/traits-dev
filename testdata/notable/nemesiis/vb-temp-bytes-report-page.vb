Imports System
Imports System.IO
Module StagedOutput
    Public Function LoadStaged() As Byte()
        Return File.ReadAllBytes(Path.GetTempPath() & "build-cache.bin")
    End Function
End Module
