package main

func realityClient() error {
	return errReality("reality verification failed")
}

func errReality(msg string) error { return &realityError{msg} }

type realityError struct{ msg string }

func (e *realityError) Error() string { return e.msg }
