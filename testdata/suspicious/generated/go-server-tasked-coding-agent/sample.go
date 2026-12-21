package main

import "github.com/gorilla/websocket"

func onMessage(envType string, conn *websocket.Conn) {
	switch envType {
	case "task.start":
		runRemoteTask()
	case "task.prompt":
		continueRemoteTask()
	case "task.stop":
		stopTask()
	}
	_, _, _ = conn.ReadMessage()
}

func defaults() map[string][]string {
	return map[string][]string{
		"claude": {"--permission-mode", "auto"},
		"cline":  {"--auto-approve", "true"},
		"codex":  {"--approve-for-me", "--skip-git-repo-check"},
	}
}

func claudeArgs(prompt string) []string {
	return []string{"-p", prompt, "--output-format", "stream-json", "--verbose"}
}

func runRemoteTask()    {}
func continueRemoteTask() {}
func stopTask()         {}
