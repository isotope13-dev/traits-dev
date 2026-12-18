package example

func collect(items []string, res struct{ Locked []string }) []string {
	res.Locked = append(res.Locked, items...)
	return res.Locked
}
