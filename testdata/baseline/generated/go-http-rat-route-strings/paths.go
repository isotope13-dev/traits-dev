package main

const apiPrefix = "/containers"

func containerExecPath(name string) string {
	return apiPrefix + "/exec"
}

func keyDir(root string) string {
	return root + "/keys"
}
