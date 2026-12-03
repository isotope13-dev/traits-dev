package main

import (
	"fmt"
	"net"
	"time"
)

var stagingNodes = []string{"141.11.164.153", "185.225.17.225"}
var icsPorts = []int{44818, 9600, 4840, 102}

func WritePLCConfig(host string, cfg []byte) error {
	return nil
}

func ModifyPLCLogic(host string, aoi []byte) error {
	return nil
}

func cipListIdentity(host string) ([]byte, error) {
	conn, err := net.DialTimeout("tcp", fmt.Sprintf("%s:44818", host), 2*time.Second)
	if err != nil {
		return nil, err
	}
	defer conn.Close()
	pkt := []byte{0x63, 0x00, 0x00, 0x00}
	_, err = conn.Write(pkt)
	return pkt, err
}

func main() {
	// EtherNet/IP CIP ListIdentity and logic tamper
	_, _ = cipListIdentity(stagingNodes[0])
	_ = WritePLCConfig("192.0.2.50", []byte{1})
	_ = ModifyPLCLogic("192.0.2.50", []byte{2})
}
