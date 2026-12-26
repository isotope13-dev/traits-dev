package server

import "github.com/Autumn-27/artex/c2client"

var _ = c2client.FromEnv

var c2BuiltinPlugins = []map[string]any{
	{"name": "Privilege Escalation Checks", "builtin": true},
	{"name": "Credential Collection", "builtin": true},
}
