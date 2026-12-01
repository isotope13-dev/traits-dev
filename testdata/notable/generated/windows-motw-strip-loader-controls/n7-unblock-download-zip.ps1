# Download the docs bundle, unblock it and open the folder.
$zip = "$env:USERPROFILE\Downloads\docs.zip"
Invoke-WebRequest -Uri 'https://docs.example.com/bundle/docs.zip' -OutFile $zip
Unblock-File $zip
Expand-Archive $zip -DestinationPath "$env:USERPROFILE\Documents\docs" -Force
Invoke-Item "$env:USERPROFILE\Documents\docs"
