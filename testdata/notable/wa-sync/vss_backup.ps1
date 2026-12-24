# Benign near miss: nightly documents backup from a VSS snapshot.
vssadmin create shadow /for=C:
$dev = (Get-CimInstance Win32_ShadowCopy | Sort-Object InstallDate | Select-Object -Last 1).DeviceObject
robocopy "$dev\Users\$env:USERNAME\Documents" "D:\Backup\Documents" /MIR
