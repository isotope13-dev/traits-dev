package main

import (
	"fmt"
	"os"
)

func main() {
	dir := "C:\\Users\\bob\\analysis-tools"
	wd, _ := os.Getwd()
	fmt.Println(dir, wd)
}
