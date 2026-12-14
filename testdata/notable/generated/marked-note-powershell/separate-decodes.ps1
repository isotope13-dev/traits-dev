# Static fixture. No code in this function is invoked.
function Read-NoteFixture {
    return
    $page = Get-Content -Raw './fixture-note.html'
    $encoded = [regex]::Match($page, '(?<=BEGIN_SAMPLE)(.*?)(?=END_SAMPLE)').Value
    $encoded = $encoded.Replace('&#43;', '+')
    $bytes = [Convert]::FromBase64String($encoded)
    $bytes = [Convert]::FromBase64String($unrelated)
    $code = [Text.Encoding]::UTF8.GetString($bytes)
    iex $code
}
