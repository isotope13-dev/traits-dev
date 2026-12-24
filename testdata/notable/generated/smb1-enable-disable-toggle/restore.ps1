# Restore or remove SMB1 file sharing.
function Undo-Smb1 {
  Enable-WindowsOptionalFeature -Online -FeatureName SMB1Protocol -NoRestart
}
function Apply-Smb1 {
  Disable-WindowsOptionalFeature -Online -FeatureName SMB1Protocol -NoRestart
}
