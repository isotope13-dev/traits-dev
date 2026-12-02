Attribute VB_Name = "modVolumeInfo"
Private Declare Function GetVolumeInformation Lib "kernel32" Alias "GetVolumeInformationA" (ByVal lpRootPathName As String, ByVal lpVolumeNameBuffer As String, ByVal nVolumeNameSize As Long, lpVolumeSerialNumber As Long, lpMaximumComponentLength As Long, lpFileSystemFlags As Long, ByVal lpFileSystemNameBuffer As String, ByVal nFileSystemNameSize As Long) As Long
Public Function VolumeSerial() As Long
    Dim serial As Long, a As String, b As String
    a = String$(255, Chr$(0)): b = String$(255, Chr$(0))
    Call GetVolumeInformation("C:\", a, 255, serial, 0, 0, b, 255)
    VolumeSerial = serial
End Function
