function Disable-ScreenLock {
    New-ItemProperty -Path "HKCU:\Control Panel\Desktop" -Name "ScreenSaveActive" -Value "0" -PropertyType string -Force
    New-ItemProperty -Path "HKCU:\Control Panel\Desktop" -Name "ScreenSaverIsSecure" -Value "0" -PropertyType string -Force
    gpupdate /force
}
