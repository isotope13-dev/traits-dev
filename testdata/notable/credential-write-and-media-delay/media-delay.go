package player

import "os/exec"

// Wait for the duration of locally selected audio, without polling a server.
func play(file string) *exec.Cmd {
	command := exec.Command("powershell", "-NoProfile", "-Command", `
$p = New-Object System.Windows.Media.MediaPlayer
$p.Open([uri]$env:AUDIO_FILE)
$p.Play()
Start-Sleep -Seconds $p.NaturalDuration.TimeSpan.TotalSeconds
`)
	command.Env = []string{"AUDIO_FILE=" + file}
	return command
}
