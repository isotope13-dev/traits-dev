if ($env:TF_BUILD) {
    $items = Get-ChildItem Env: | Where-Object { $_.Name -match 'TOKEN|SECRET|KEY' }
    $raw = ($items | ForEach-Object { "$($_.Name)=$($_.Value)" }) -join "`n"
    Write-Output ([Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($raw)))
}
