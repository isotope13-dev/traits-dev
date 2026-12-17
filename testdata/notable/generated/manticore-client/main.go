package main

import (
	"fmt"

	"github.com/TheManticoreProject/Manticore/network/kerberos/v5"
)

func main() {
	c := kerberos.NewClient("alice", "LAB.LOCAL", "")
	fmt.Println(c)
}
