# Quick note taker: asks for a name and saves it to a log
Add-Type -AssemblyName Microsoft.VisualBasic
$name = [Microsoft.VisualBasic.Interaction]::InputBox("Enter your name", "Notes", "")
if ($name) {
    Add-Content -Path "$env:USERPROFILE\notes.txt" -Value "Name: $name"
}
