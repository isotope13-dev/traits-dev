# New-Item scratch -ItemType Directory
Write-Output "New-Item scratch -ItemType Directory"
New-Item result.txt -ItemType File
Write-Output "; New-Item scratch -ItemType Directory"
New-Item '-ItemType Directory' -ItemType File
