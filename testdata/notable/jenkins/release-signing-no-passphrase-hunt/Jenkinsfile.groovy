node('worker') {
    withCredentials([file(credentialsId: 'gpg-key', variable: 'GPGKEY'), string(credentialsId: 'gpg-pass', variable: 'GPGPASS')]) {
        sh 'gpg --batch --import "$GPGKEY"'
        sh 'gpg --list-secret-keys --with-colons | grep -q sec'
        sh 'for f in $(find workspace/target -maxdepth 1 -name "*.tar.gz"); do gpg --batch --pinentry-mode loopback --passphrase "$GPGPASS" --detach-sign --armor "$f"; done'
        sh 'find workspace/target -name "*.asc" -exec ls -la {} +'
    }
    def conn = new URL('https://example.org/defaults.json').openConnection()
    def txt = conn.getInputStream().getText()
    echo "loaded ${txt.size()} bytes"
}
