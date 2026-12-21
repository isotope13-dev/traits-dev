package integration

// The shell hook prunes its own tagged bootstrap entry.
const hook = `entry=$(HISTTIMEFORMAT= history 1); case $entry in *"integration-ready="*) history -d "$(printf '%s\n' "$entry" | awk '{print $1}')" ;; esac`
