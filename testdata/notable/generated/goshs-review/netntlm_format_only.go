package main

import "fmt"

var sig = []byte("NTLMSSP\x00")

func label(u, d, c, p, b string) string {
	return fmt.Sprintf("%s::%s:%s:%s:%s", u, d, c, p, b)
}
