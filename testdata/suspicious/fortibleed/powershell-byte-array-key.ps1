param([string]$config)
$entry = [regex]::Match($config, 'set (?:password|passwd) ENC (\S+)')
$raw = [Convert]::FromBase64String($entry.Groups[1].Value)
$aes = [System.Security.Cryptography.Aes]::Create()
$aes.Key = [byte[]](0x4D,0x61,0x72,0x79,0x20,0x68,0x61,0x64,0x20,0x61,0x20,0x6C,0x69,0x74,0x74,0x6C)
$aes.Padding = 'None'
$decryptor = $aes.CreateDecryptor()
$plaintext = $decryptor.TransformFinalBlock($raw, 4, $raw.Length - 4)
