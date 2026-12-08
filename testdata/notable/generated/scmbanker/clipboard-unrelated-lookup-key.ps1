Add-Type -AssemblyName System.Windows.Forms
$labels = @{ 'default' = 'Account copied' }
$labelKey = 'default'
while ($true) {
    $copied = [System.Windows.Forms.Clipboard]::GetText()
    if ($copied -match '^\d{16}$') {
        $prefix = $copied.Substring(0, 6)
        if ($labels.ContainsKey($labelKey)) {
            $label = $labels[$labelKey]
            if ($label) {
                [System.Windows.Forms.Clipboard]::SetText($label)
            }
        }
    }
    Start-Sleep -Milliseconds 250
}
