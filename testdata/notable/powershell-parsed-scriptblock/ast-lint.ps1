param([string]$File)
$src = Get-Content -Raw $File
$tokens=$null;$errors=$null
$ast = [System.Management.Automation.Language.Parser]::ParseInput($src,[ref]$tokens,[ref]$errors)
if ($errors.Count) { $errors | ForEach-Object { Write-Warning $_.Message } ; return }
$sb = $ast.GetScriptBlock()
$ast.FindAll({ $args[0] -is [System.Management.Automation.Language.FunctionDefinitionAst] }, $true) | Select-Object Name
