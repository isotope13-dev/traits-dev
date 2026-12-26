package server

import "github.com/Autumn-27/artex/c2client"

var _ = c2client.FromEnv

var pluginLabels = map[string]string{
	"Privilege Escalation Checks": "Privilege Escalation Checks",
	"Credential Collection":       "Credential Collection",
}
