package server

// C2 OS adaptation builds both Windows task and Linux cron jobs.
func scheduleCommands(action, cmd string) string {
	if action == "add" {
		return "$a=New-ScheduledTaskAction -Execute 'cmd.exe' -Argument '/c " + cmd + "';Register-ScheduledTask -TaskName ('FORANG_SCH_'+(Get-Random)) -Action $a"
	}
	return "(crontab -l 2>/dev/null | grep -v 'FORANG_SCH'; echo '*/5 * * * * " + cmd + " # FORANG_SCH') | crontab -"
}
