Attribute VB_Name = "modHostCheck"
Private Declare Function GetVolumeInformation Lib "kernel32" Alias "GetVolumeInformationA" (ByVal lpRootPathName As String, ByVal lpVolumeNameBuffer As String, ByVal nVolumeNameSize As Long, lpVolumeSerialNumber As Long, lpMaximumComponentLength As Long, lpFileSystemFlags As Long, ByVal lpFileSystemNameBuffer As String, ByVal nFileSystemNameSize As Long) As Long
Public Function IsAnalysisHost() As Boolean
    Dim serial As Long, name1 As String, name2 As String
    name1 = String$(255, Chr$(0)): name2 = String$(255, Chr$(0))
    Call GetVolumeInformation("C:\", name1, 255, serial, 0, 0, name2, 255)
    IsAnalysisHost = (serial = Val("-1340953750"))
End Function
