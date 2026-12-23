package helper

const imageReader = `
Add-Type -AssemblyName System.Windows.Forms
$image = [Windows.Forms.Clipboard]::GetImage()
`

const qualifiedImageReader = "[System.Windows.Forms.Clipboard] :: GetImage ()"
