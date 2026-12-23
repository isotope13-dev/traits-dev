package main
func enumerate() {
 dialer := smb2.NewDialer()
 sess := smbsession.Dial(dialer)
 sess.ListShares()
 println("report.txt")
}
