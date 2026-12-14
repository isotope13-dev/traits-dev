# Static fixture. This function is never called.
function Save-NoteFixture {
    return

    $url = 'https://hypernotepad.com/n/7882aecadcb8edbb'
    Invoke-WebRequest -Uri $url -OutFile './fixture-note.txt' -UseBasicParsing
}
