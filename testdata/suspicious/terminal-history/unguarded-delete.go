package integration

// Reading the latest entry alone does not establish a cleanup guard.
const hook = `entry=$(HISTTIMEFORMAT= history 1); history -d 1`
