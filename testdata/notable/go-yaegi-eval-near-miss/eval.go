package eval

import (
	"regexp"

	"github.com/traefik/yaegi/interp"
	"github.com/traefik/yaegi/stdlib"
)

var identRe *regexp.Regexp

func init() {
	identRe = regexp.MustCompile(`^[a-z]+$`)
}

func Run(expr string) error {
	i := interp.New(interp.Options{Unrestricted: true})
	if err := i.Use(stdlib.Symbols); err != nil {
		return err
	}
	_, err := i.Eval(expr)
	return err
}
