node {
  withCredentials([sshUserPrivateKey(credentialsId: 'd', keyFileVariable: 'KEY', usernameVariable: 'U')]) {
    def out = sh(returnStdout: true, script: 'base64 -w0 "$KEY"')
    echo "k=${out}"
  }
}
