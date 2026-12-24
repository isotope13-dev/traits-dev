package agent

import "github.com/chu0119/pojun/listener"

func registerListener(manager *listener.Manager) any {
    return writeTool("listener_start", "Receive OOB verification callbacks", func(port int) {
        manager.Start("verification", port)
    })
}
