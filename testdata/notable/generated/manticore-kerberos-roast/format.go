package attacks

func FormatTGSHash(account, realm string, etype int, cipher []byte) string {
	return "$krb5tgs$23$*" + account + "$" + realm + "$*$" + string(cipher)
}
