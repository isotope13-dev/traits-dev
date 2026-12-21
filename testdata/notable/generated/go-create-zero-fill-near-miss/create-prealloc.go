package main

import "os"

func ensure(path string, size int) error {
	if _, err := os.Stat(path); os.IsNotExist(err) {
		f, err := os.Create(path)
		if err != nil {
			return err
		}
		block := make([]byte, size)
		if _, err := f.Write(block); err != nil {
			os.Remove(path)
			return err
		}
		return f.Close()
	} else if err == nil {
		f, err := os.OpenFile(path, os.O_RDWR, 0644)
		if err != nil {
			return err
		}
		return f.Close()
	}
	return nil
}
