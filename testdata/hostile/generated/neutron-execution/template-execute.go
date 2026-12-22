package main

import "github.com/chainreactors/neutron/templates"

func main() {
	tmpl := templates.New()
	_ = tmpl.Execute(targetURL, nil)
}
