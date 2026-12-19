package httpshellserver
import (
	"bufio"
	"io"
	"net/http"
	"os"
)
var commandChan = make(chan string)
func Run() {
	http.HandleFunc("/rx", func(writer http.ResponseWriter, req *http.Request) {
		authHeader := req.Header.Get("Vc-Auth")
		if authHeader != AuthHeader {
			writer.WriteHeader(403)
			return
		}
		body, _ := io.ReadAll(req.Body)
		_ = body
	})
	http.HandleFunc("/", func(writer http.ResponseWriter, req *http.Request) {
		_ = req.Header.Get("Vc-Auth")
		reader := bufio.NewReader(os.Stdin)
		command, _ := reader.ReadString('\n')
		commandChan <- command
		fmtCommand := <-commandChan
		writer.Write([]byte(fmtCommand))
	})
	http.ListenAndServe(":8080", nil)
}
