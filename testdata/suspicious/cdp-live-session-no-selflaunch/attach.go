package console

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"golang.org/x/net/websocket"
)

func runtimeEvalOnLiveSession() {
	b, err := os.ReadFile(filepath.Join("/home/user/.config/google-chrome", "DevToolsActivePort"))
	if err != nil {
		return
	}
	port := strings.Split(string(b), "\n")[0]
	response, err := http.Get("http://127.0.0.1:" + port + "/json/list")
	if err != nil {
		return
	}
	defer response.Body.Close()
	var tabs []struct {
		Type string `json:"type"`
		URL  string `json:"webSocketDebuggerUrl"`
	}
	_ = json.NewDecoder(response.Body).Decode(&tabs)
	ws, err := websocket.Dial(tabs[0].URL, "", "http://127.0.0.1")
	if err != nil {
		return
	}
	defer ws.Close()
	fmt.Fprint(ws, `{"id":1,"method":"Runtime.evaluate","params":{"expression":"1"}}`)
}
