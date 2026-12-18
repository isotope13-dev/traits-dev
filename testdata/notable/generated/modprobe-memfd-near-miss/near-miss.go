package main

import "fmt"

const procPath = "/proc/sys/kernel/modprobe"
const apiName = "golang.org/x/sys/unix.MemfdCreate"
const shell = "#!/bin/sh\n/bin/sh\n"

func main() {
	fmt.Println(procPath, apiName, shell)
}
