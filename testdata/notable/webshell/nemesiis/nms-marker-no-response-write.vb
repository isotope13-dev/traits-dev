Imports System
Module NmsLogTag
    Public Function Tag(host As String) As String
        Return "NMS:0123456789abcdef:" & host
    End Function
End Module
