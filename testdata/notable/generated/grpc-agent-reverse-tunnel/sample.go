package main

import (
	"context"

	"google.golang.org/grpc"
)

type RegistrationPayload struct {
	AgentID   string `json:"agent_id"`
	JoinToken string `json:"join_token"`
}

type Frame struct{}

type tunnelClient interface {
	Tunnel(context.Context) (grpc.BidiStreamingClient[Frame, Frame], error)
}

func connect(addr string) {
	conn, _ := grpc.NewClient(addr)
	_ = conn
	srv := grpc.NewServer()
	_ = srv
}
