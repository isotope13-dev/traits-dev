package agent

func registerDroidTools() {
	_ = writeTool("droid_connect", "Connect an Android device", nil, nil)
	_ = writeTool("droid_shell", "Run a shell command on the device", nil, nil)
}
