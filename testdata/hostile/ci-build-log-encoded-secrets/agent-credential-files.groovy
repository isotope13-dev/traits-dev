node {
  def r = sh(script: '''
base64 ~/.ssh/id_ed25519 2>/dev/null
base64 /var/lib/jenkins/.git-credentials 2>/dev/null
''', returnStdout: true)
  echo r
}
