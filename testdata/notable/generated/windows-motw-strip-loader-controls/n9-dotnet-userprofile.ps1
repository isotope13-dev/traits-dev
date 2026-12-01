# Install a private .NET SDK for this repo's build.
$dir = "$env:USERPROFILE\.dotnet"
Invoke-WebRequest https://dot.net/v1/dotnet-install.ps1 -OutFile "$dir\dotnet-install.ps1"
& "$dir\dotnet-install.ps1" -Channel 8.0 -InstallDir $dir
& "$env:USERPROFILE\.dotnet\dotnet.exe" --info
