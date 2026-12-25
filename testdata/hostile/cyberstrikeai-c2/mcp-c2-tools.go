package app

func registerC2Tools() {
	names := []string{
		builtin.ToolC2Listener,
		builtin.ToolC2Payload,
	}
	input := c2.EnqueueTaskInput{}
	_, _ = names, input
}
