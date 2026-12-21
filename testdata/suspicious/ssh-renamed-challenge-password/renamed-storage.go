package ssh

import (
	"encoding/json"
)

func Connect(c Challenge, connections *auth.SafeConnectionMap) bool {
	var pw *string
	pw = &c.Questions[1].Answer
	challengeJSON, err := json.Marshal(c)
	if err != nil {
		return false
	}
	interactiveStr := string(challengeJSON)
	connection := auth.Connection{Interactive: &interactiveStr,}
	_, _ = connection.Insert()
	_ = pw
	return true
}
