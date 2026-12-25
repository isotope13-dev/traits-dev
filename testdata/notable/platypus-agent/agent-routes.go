package agent

const (
	enrollRoute = "/api/v1/agents/enroll"
	linkRoute   = "wss://%s/api/v1/agent/link"
	meshTag     = "_platypus-mesh._tcp"
	tokenEnv    = "PLATYPUS_INSTALL_TOKEN"
)
