package main

import "fmt"

var sig = []byte("NTLMSSP\x00")

func record(u, d, c, p, b string) (string, string) {
	return fmt.Sprintf("%s::%s:%s:%s:%s", u, d, c, p, b), "hashcat -m 5600"
}
