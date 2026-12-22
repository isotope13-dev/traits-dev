package main

// An unrelated API with the same method name is not a JavaScript runtime.
type runner struct{}

func (runner) RunProgram() {}

func main() {
    // import js "github.com/Mzack9999/goja"
    r := runner{}
    r.RunProgram()
}
