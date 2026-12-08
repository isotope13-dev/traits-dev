SetOutPath $INSTDIR
File egrabitsetup.exe
File app.dll
Exec '"$INSTDIR\egrabitsetup.exe"'
Exec '"c:\windows\system32\rundll32.exe" "$INSTDIR\app.dll",Control_RunDLL'
Return
