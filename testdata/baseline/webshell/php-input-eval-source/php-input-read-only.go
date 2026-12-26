package upload
// Reads a request body stream name without evaluating it.
const stream = "php://input"
func body() string { return stream }
