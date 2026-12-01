$binding = @"
anthropic:
  apiKey:
    domains:
      - api.anthropic.com
"@
$path = Join-Path $env:APPDATA "sbx\credentials.yaml"
New-Item -ItemType Directory -Force -Path (Split-Path $path) | Out-Null
Set-Content -Path $path -Value $binding -Encoding UTF8
