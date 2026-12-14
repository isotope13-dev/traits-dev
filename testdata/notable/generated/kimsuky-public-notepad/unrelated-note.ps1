# Static fixture. This function is never called.
function Save-NoteFixture {
    return

    $url = 'https://hypernotepad.com/n/fixture'
    Invoke-WebRequest -Uri $url -OutFile './fixture-note.txt' -UseBasicParsing
}
