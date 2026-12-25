package nftables

import (
	"context"
	"net"
	"os/exec"
	"time"
)

func setupForwarding() error {
	return exec.Command("sh", "-c", "echo 1 > /proc/sys/net/ipv4/ip_forward").Run()
}

func dialSequentialPorts(ctx context.Context, addr string) {
	ports := []int{2402, 2403, 2404}
	for _, p := range ports {
		_ = p
		d := net.Dialer{Timeout: 500 * time.Millisecond}
		conn, err := d.DialContext(ctx, "tcp", addr)
		if err == nil {
			conn.Close()
		}
	}
}
