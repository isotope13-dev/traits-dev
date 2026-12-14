# Static fixture. The only input is an embedded, inert HTML example.
$note = '<p>SundunV3JpdGUtT3V0cHV0ICdzdGF0aWMgZml4dHVyZSc=DUEdn</p>'
$code = [regex]::Match($note, '(?<=Sundun)(.*?)(?=DUEdn)').Value
$code = $code.Replace('&#x2B;', '+')
$code = [System.Convert]::FromBase64String($code)
$code = [System.Text.Encoding]::UTF8.GetString($code)
if ($false) { Write-Output $code }
