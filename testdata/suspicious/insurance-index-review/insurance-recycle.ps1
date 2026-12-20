Get-ChildItem -Path 'C:\$Recycle.Bin' -Recurse -Filter '*insurance*.pdf' | Select-Object FullName
