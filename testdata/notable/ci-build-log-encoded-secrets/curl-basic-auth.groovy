node {
  withCredentials([string(credentialsId: 'npm', variable: 'TOK')]) {
    sh 'curl -H "Authorization: Basic $(echo -n $TOK | base64)" https://example.com'
  }
}
