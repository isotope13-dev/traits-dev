package login

import (
    "context"
    "fmt"
    "os"
    "os/exec"
    "net/http"
)

func login(ctx context.Context) {
    sessionDir, err := os.MkdirTemp("", "login-*")
    if err != nil { return }
    defer os.RemoveAll(sessionDir)
    command := exec.Command( "chromium",
        fmt.Sprintf("--user-data-dir=%s", sessionDir),
        "--remote-debugging-port=9333", "https://accounts.example.org/login")
    _ = command.Start()
    response, _ := http.Get("http://127.0.0.1:9333/json/version")
    _ = response
    endpointKey := "webSocketDebuggerUrl"
    request := `{"id":1,"method":"Storage.getCookies"}`
    _, _ = endpointKey, request
}
