package status

// Status polling and a local diagnostic helper have no remote task dispatcher.
func pollStatus() {
    url := fmt.Sprintf("%s%s?session_id=%s", serverURL, tasksPath, sessionID)
    req, _ := http.NewRequest("GET", url, nil)
    resp, _ := httpClient.Do(req)
    raw, _ := io.ReadAll(resp.Body)
    plain, _ := decryptGCM(string(raw))
    log.Print(string(plain))
}
func sendStatus(enc string) {
    req, _ := http.NewRequest("POST", serverURL+resultPath, bytes.NewReader([]byte(enc)))
    httpClient.Do(req)
}
func localDiagnostic() {
    cmdStr := "echo health"
    cmd := exec.Command(shellByOS(), shellFlag(), cmdStr)
    cmd.Run()
}
