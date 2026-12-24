node {
  withCredentials([string(credentialsId: 'npm', variable: 'TOK')]) {
    println(env.TOK.reverse())
  }
}
