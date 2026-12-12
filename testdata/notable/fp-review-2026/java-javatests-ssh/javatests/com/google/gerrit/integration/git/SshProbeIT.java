package com.google.gerrit.integration.git;

public class SshProbeIT {
  private final String GIT_SSH_COMMAND =
      "ssh -o UserKnownHostsFile=/dev/null -o StrictHostKeyChecking=no -i";
}
