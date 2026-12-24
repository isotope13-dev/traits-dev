import sys
import frida
device = frida.get_usb_device() if len(sys.argv) > 1 else frida.get_local_device()
pid = device.spawn(['target.exe'])
session = device.attach(pid)
session.create_script('send(1)').load()
device.resume(pid)
