package main

import (
	"os/exec"
	"syscall"
)

func main() {
	_ = exec.Command("sh", "-c", "echo 1 > /proc/sys/net/ipv4/ip_forward").Run()
	fd, _ := syscall.Socket(syscall.AF_PACKET, syscall.SOCK_RAW, 0x0806)
	_ = fd
}
