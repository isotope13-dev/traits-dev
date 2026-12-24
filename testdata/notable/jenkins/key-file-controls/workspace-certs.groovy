pipeline {
  agent any
  stages {
    stage('package') {
      steps {
        sh """
          find ./build -type f -name '*.pem' | head -50
          grep -ril 'passphrase' docs | head
        """
      }
    }
  }
}
