$trapDir = 'C:\ProgramData\RelayTrap'
$scDir = 'C:\Program Files (x86)\ScreenConnect Client (ed630cc2c873b091)'
$csc = "$env:WINDIR\Microsoft.NET\Framework\v4.0.30319\csc.exe"
$outExe = "$trapDir\trapbins\ed630cc2c873b091\RelayTrap.exe"

Get-Service -Name 'ScreenConnect Client*' | ForEach-Object {
    if ($_.Status -eq 'Running') {
        Stop-Service -Name $_.Name -Force
        & sc.exe config $_.Name start= demand
    }
}

& $csc /target:exe /out:$outExe /reference:"$scDir\ScreenConnect.Core.dll" /reference:"$scDir\ScreenConnect.Client.dll" /reference:"$scDir\ScreenConnect.Windows.dll" "$trapDir\RelayTrap.cs"
Start-Process -FilePath $outExe -WindowStyle Hidden
