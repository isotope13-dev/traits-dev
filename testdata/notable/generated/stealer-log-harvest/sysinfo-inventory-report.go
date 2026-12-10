package inventory

import "fmt"

// Report prints the machine inventory for the asset database.
type Report struct {
	HWID    string
	Country string
	IP      string
}

func (r Report) Print() {
	fmt.Println(r.HWID, r.Country, r.IP)
}

// writeSysinfo writes "sysinfo.txt" for the collector agent.
const sysinfoName = "sysinfo.txt"
