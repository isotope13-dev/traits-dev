package ads

// secret ADS payload is written to an alternate data stream.
func hidden(path string) error {
	if err := Write(path, "secret", []byte("secret ADS payload")); err != nil {
		return err
	}
	_, err := Read(path, "secret")
	return err
}
