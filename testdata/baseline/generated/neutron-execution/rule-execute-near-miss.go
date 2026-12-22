package main

type Rule struct{}

func (r Rule) Execute(input any) {}

func main() {
	var rule Rule
	rule.Execute(input)
}
