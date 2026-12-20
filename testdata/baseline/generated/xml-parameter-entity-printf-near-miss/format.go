package demo

import "fmt"

func FormatError(got, want string) error {
	return fmt.Errorf("got %q; want %q", got, want)
}
