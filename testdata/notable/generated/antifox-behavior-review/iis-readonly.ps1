Add-Type -AssemblyName System.Web
$config = [System.Web.Configuration.WebConfigurationManager]::OpenMappedWebConfiguration($map, '/')
$config.ConnectionStrings.ConnectionStrings | Select-Object Name
$config.AppSettings.Settings | Select-Object Key
