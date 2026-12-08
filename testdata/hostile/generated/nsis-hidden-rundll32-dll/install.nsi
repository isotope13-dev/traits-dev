SetOutPath $INSTDIR
File egrabitsetup.exe
File TmProvider.dll
SetFileAttributes egrabitsetup.exe HIDDEN
SetFileAttributes TmProvider.dll HIDDEN
Exec '"c:\windows\system32\rundll32.exe" "$INSTDIR\TmProvider.dll",RunDllEntry'
Exec '"$INSTDIR\egrabitsetup.exe"'
Return
