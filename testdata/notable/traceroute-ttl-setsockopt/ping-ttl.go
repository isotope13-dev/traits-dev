package main

import (
	"net"
	"syscall"
)

// setTTL lets a traceroute tool probe hop counts.
func setTTL(fd int, ttl int) error {
	return syscall.SetsockoptInt(fd, syscall.IPPROTO_IP, syscall.IP_TTL, ttl)
}

var _ = net.IPv4len
