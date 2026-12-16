# Print the ASCII letters of a byte table; no decoding, no assembly loading.
$header = (77,90,69,82)
$text = -join ($header | ForEach-Object { [char]$_ })
Write-Output "Header letters: $text"
