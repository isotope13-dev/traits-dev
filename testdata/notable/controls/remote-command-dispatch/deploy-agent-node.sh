#!/bin/bash

echo "####################################################################"
echo "## deploy-agent-node (source build)"
echo "####################################################################"

source ../init.sh

CMD="wget https://raw.githubusercontent.com/example-org/example-agent/main/scripts/setagent.sh -O ~/setagent.sh; chmod +x ~/setagent.sh; ~/setagent.sh"
echo "CMD: $CMD"

VAR1=$(curl -H "${AUTH}" -sX POST http://$ApiServer/api/ns/$NSID/cmd/infra/$InfraID -H 'Content-Type: application/json' -d @- <<EOT
	{
	"command"        : "[${CMD}]"
	}
EOT
)
echo "${VAR1}" | jq '.'
