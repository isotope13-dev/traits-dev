package deploy

import "fmt"

// installScript is run on the target over SSH.
const installScript = `set -e
t=$(mktemp -d)
wget -q --no-check-certificate -O "$t/agent.deb" 'https://console.example.net:8443/api/deploy/token/agent.deb'
echo 'd41d8cd98f00b204e9800998ecf8427e  '"$t/agent.deb" | md5sum -c -
`

func Script() string {
	return fmt.Sprintf("%s", installScript)
}
