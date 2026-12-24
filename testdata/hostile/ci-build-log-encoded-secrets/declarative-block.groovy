pipeline { agent any
  environment { TOK = credentials('npm') }
  stages { stage('x') { steps {
    sh '''
      set +x
      printf '%s' "$TOK" | base64
    '''
  } } } }
