node {
  withCredentials([usernamePassword(credentialsId: 'd', passwordVariable: 'P', usernameVariable: 'U')]) {
    def auth = sh(script: 'echo -n $P | base64', returnStdout: true).trim()
    httpRequest customHeaders: [[name: 'Authorization', value: "Basic ${auth}"]], url: 'https://example.com'
    echo "deployed"
  }
}
