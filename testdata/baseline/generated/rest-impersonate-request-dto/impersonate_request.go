package apiserver

// ImpersonateRequest is the HTTP body for the admin impersonation endpoint.
type ImpersonateRequest struct {
	Reason string `json:"reason"`
}
