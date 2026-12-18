import subprocess


def eject_drive(letter: str):
    # Ordinary removable-media eject with no Explorer window handling.
    script = f"$s = New-Object -ComObject Shell.Application; $s.Namespace(17).ParseName('{letter}:').InvokeVerb('Eject')"
    subprocess.run(["powershell", "-NoProfile", "-Command", script], check=False)


if __name__ == "__main__":
    eject_drive("F")
