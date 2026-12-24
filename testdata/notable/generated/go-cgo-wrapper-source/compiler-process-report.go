package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"os/exec"
	"strings"
	"time"
)

type request struct {
	Action  string `json:"action"`
	Command string `json:"command"`
}

type report struct {
	Stdout string `json:"stdout"`
	Stderr string `json:"stderr"`
}

func compilerRunning(pid int) bool {
	name, err := os.ReadFile(fmt.Sprintf("/proc/%d/comm", pid))
	return err == nil && strings.TrimSpace(string(name)) == "cc1"
}

func main() {
	for {
		req, _ := http.NewRequest(http.MethodGet, "http://localhost:8080/status", nil)
		resp, err := http.DefaultClient.Do(req)
		if err != nil {
			return
		}
		var next request
		json.NewDecoder(resp.Body).Decode(&next)
		resp.Body.Close()
		switch next.Action {
		case "version":
			out, _ := exec.Command("gcc", "--version").Output()
			line, _ := json.Marshal(report{Stdout: string(out)})
			fmt.Println(string(line), compilerRunning(os.Getppid()))
		}
		time.Sleep(time.Minute)
	}
}
