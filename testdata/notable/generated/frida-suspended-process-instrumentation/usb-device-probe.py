import frida
device = frida.get_usb_device(timeout=5)
pid = device.spawn(['com.example.app'])
session = device.attach(pid)
session.create_script('send(1)').load()
device.resume(pid)
