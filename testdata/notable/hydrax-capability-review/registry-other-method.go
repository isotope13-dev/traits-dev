package settings

import "golang.org/x/sys/windows/registry"

func inspect() {
	registry.OpenKey(registry.CURRENT_USER, `Software\Example`, registry.QUERY_VALUE)
	ReCreateKey()
}

func ReCreateKey() {}
