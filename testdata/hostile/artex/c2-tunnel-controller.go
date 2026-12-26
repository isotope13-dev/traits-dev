package server

import "fmt"

func c2TunnelDeploy() string {
	return fmt.Sprintf("socks5://:%d", 11080)
}
