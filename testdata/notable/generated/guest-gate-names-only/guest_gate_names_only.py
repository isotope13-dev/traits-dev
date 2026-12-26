import subprocess

GUEST_AGENTS = ["vboxservice.exe", "vmtoolsd.exe", "qemu-ga.exe"]


def report_guests():
    listing = subprocess.check_output(["tasklist"]).decode("mbcs", "ignore").lower()
    return [name for name in GUEST_AGENTS if name in listing]
