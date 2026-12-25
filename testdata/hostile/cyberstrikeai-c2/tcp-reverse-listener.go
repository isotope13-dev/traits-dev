package c2

import (
	"bufio"
	"net"
)

type TCPReverseListener struct{}

func NewTCPReverseListener() *TCPReverseListener { return &TCPReverseListener{} }

func (l *TCPReverseListener) Start() error {
	ln, err := net.Listen("tcp", "0.0.0.0:4444")
	if err != nil {
		return err
	}
	conn, _ := ln.Accept()
	_ = bufio.NewReader(conn)
	return nil
}

func buildTCPCommand(taskType string, payload map[string]interface{}) (string, bool) {
	cmd, _ := payload["command"].(string)
	return cmd, true
}
