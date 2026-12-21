# Startup hook that logs the host name for local debugging. No network use.
import socket


def _log_host():
    print("host:", socket.gethostname())


_log_host()
