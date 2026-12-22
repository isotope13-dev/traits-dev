import frida
session = frida.attach(1234)
session.create_script('send(1)').load()
