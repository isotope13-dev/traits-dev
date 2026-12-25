package handlers

import (
	"os/exec"
)

type ExecuteReq struct {
	Path string
	Args []string
}

func executeHandler(req *ExecuteReq) error {
	cmd := exec.Command(req.Path, req.Args...)
	return cmd.Run()
}
