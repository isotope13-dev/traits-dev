Add-Type -AssemblyName System.Web


$k = [System.Web.Configuration.WebConfigurationManager]::GetSection('system.web/machineKey')


$f = [System.Reflection.BindingFlags]'NonPublic,Instance'


$v = $k.GetType().GetProperty('ValidationKeyInternal', $f).GetValue($k, $null)


$d = $k.GetType().GetProperty('DecryptionKeyInternal', $f).GetValue($k, $null)


'validationKey=' + (($v | % { $_.ToString('X2') }) -join '')


'decryptionKey=' + (($d | % { $_.ToString('X2') }) -join '')


'validation=' + $k.Validation; 'decryption=' + $k.Decryption; 'compatMode=' + $k.CompatibilityMode
