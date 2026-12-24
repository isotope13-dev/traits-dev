package updater

// sysvTemplate starts the installed collector in the background when systemd
// is unavailable. The binary is already installed; nothing is downloaded.
const sysvTemplate = `#!/bin/sh
PROGRAM=/opt/example-collector/collector
START_CMD="nohup $PROGRAM --config config.yaml > /dev/null 2>&1 &"
eval "$START_CMD"
`
