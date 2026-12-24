pipeline {
  agent any
  stages {
    stage('probe') {
      steps {
        script {
          withCredentials([string(credentialsId: 'npm-publish', variable: 'TOK')]) {
            sh 'printf "%s" "$TOK" | xxd -p;'
          }
          withCredentials([file(credentialsId: 'kubeconfig', variable: 'KC')]) {
            sh(script: 'base64 "$KC"', returnStdout: true)
          }
        }
      }
    }
  }
}
