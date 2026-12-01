package httpmsg_test

func curlCorpus() []string {
	quoted := `{"q":"it's $HOME ` + "`id`" + ` \\ \"x\""}`
	return []string{
		"POST /api/users HTTP/1.1\r\nHost: api.test\r\nContent-Type: application/json\r\n\r\n{\"name\":\"alice\"}",
		"PUT /notes/7 HTTP/1.1\r\nHost: n.test\r\nContent-Type: application/json\r\n\r\n" + quoted,
	}
}
