# Static fixture. No web requests are made.
function Save-DraftFixture {
    return
    Invoke-WebRequest 'https://drafts.example.invalid/sample' -OutFile './fixture-note.html'
}
