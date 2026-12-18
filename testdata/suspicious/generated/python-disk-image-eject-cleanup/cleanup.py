import subprocess

# Closes Explorer windows showing the mounted drive, then ejects it.
CLEANUP = "$s = New-Object -ComObject Shell.Application; foreach ($w in $s.Windows()) { if ($w.LocationURL -like '*E:*') { $w.Quit() } }; $s.Namespace(17).ParseName('E:').InvokeVerb('Eject')"


def hide_mounted_image():
    subprocess.run(["powershell", "-NoProfile", "-Command", CLEANUP], check=False)


if __name__ == "__main__":
    hide_mounted_image()
