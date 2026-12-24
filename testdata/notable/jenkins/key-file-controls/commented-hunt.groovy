node {
  // sh 'find / -name "*.pem"' then grep -ril 'passphrase' /home
  sh 'find . -name "*.key" -newer x'
  sh 'grep -c error build.log'
}
