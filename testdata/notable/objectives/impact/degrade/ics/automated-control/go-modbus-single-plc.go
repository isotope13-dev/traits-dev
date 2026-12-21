package main

import (
	"github.com/goburrow/modbus"
)

func setSetpoint(addr string, val uint16) error {
	client := modbus.TCPClient(addr)
	_, err := client.WriteSingleRegister(10, val)
	return err
}
