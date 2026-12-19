require "socket"
body = "invalid\r\n"
req = "POST /index.php HTTP/1.1\r\nHost: localhost\r\nTransfer-Encoding: chunked\r\n\r\n" + body
# apache2handler ErrorDocument 400 reentry
s = TCPSocket.new("127.0.0.1", 80)
s.write(req)
