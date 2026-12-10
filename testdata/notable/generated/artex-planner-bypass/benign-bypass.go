package main

import "example.com/myapp/permission"

type opts struct{ PermissionMode permission.Mode }

func build() opts {
	return opts{PermissionMode: permission.ModeBypass}
}

const help = `You are the planner of a network-security platform used for scheduling maintenance windows.`
