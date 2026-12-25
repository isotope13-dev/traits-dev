package main

// Ordinary Kerberos client library usage, not an attack tool.
import "fmt"

func main() {
    fmt.Println("AS Exchange Error: failed sending AS_REQ to KDC")
    fmt.Println("TGS Exchange Error: failed to marshal TGS_REQ")
    fmt.Println("Couldn't find any KDCs for realm EXAMPLE.COM")
    fmt.Println("github.com/ropnop/gokrb5/client")
}
