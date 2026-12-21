package runner
type Runner struct{}
func (r Runner) RunString(s string) string { return s }
func execute(r Runner) { r.RunString("example") }
