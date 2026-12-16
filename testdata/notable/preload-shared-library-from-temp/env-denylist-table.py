"""Variables a sandbox must strip from an untrusted base image."""

HOSTILE_ENV = {
    "LD_PRELOAD": "/tmp/evil.so",
    "LD_LIBRARY_PATH": "/tmp/lib",
    "LD_AUDIT": "/tmp/audit.so",
    "GCONV_PATH": "/tmp/gconv",
    "PYTHONPATH": "/tmp/app",
    "PYTHONSTARTUP": "/tmp/start.py",
    "BASH_ENV": "/tmp/rc.sh",
    "HTTPS_PROXY": "http://base:3128",
}
