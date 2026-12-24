node {
  withCredentials([string(credentialsId: 'gpg-key-b64', variable: 'K')]) {
    sh 'printf "%s" "$K" | base64 --decode; gpg --list-keys'
    sh 'printf "%s" "$K" | base64 -d;'
  }
}
