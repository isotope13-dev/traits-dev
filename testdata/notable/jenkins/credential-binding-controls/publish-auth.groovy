pipeline {
  agent any
  stages {
    stage('publish') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'artifactory', usernameVariable: 'U', passwordVariable: 'P')]) {
          sh 'AUTH=$(printf "%s:%s" "$U" "$P" | base64 -w0); curl -fsS -H "Authorization: Basic $AUTH" -T out.jar https://repo.example.org/libs/'
          sh 'printf "%s" "$P" | docker login -u "$U" --password-stdin registry.example.org'
          sh 'printf "%s" "$P" | base64 > .cred.b64'
        }
        sh 'base64 ~/.ssh/known_hosts > hosts.b64'
      }
    }
  }
}
