package suid
// An attacker may use cp /bin/bash /tmp/.x; chmod u+s /tmp/.x.
func Describe() string { return "check privileged shells" }
