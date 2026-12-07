# Invokes a repo-local cache script through a download-named variable.
$downloadScript = (Resolve-Path '.github/actions/download-build-cache/scripts/download-build-cache.ps1').Path
& $downloadScript 2>&1 | Out-Null
