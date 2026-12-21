package decoy

import "syscall"

// decoyHello sends a fake ClientHello that expires before the real server,
// so inspection sees a handshake the server never completes.
func decoyHello(fd int, ttl int, hello []byte) error {
	if err := syscall.SetsockoptInt(fd, syscall.IPPROTO_IP, syscall.IP_TTL, ttl); err != nil {
		return err
	}
	_, err := syscall.Write(fd, hello)
	return err
}
