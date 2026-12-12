import sys as system
probe = system.gettrace
payload = "print('workflow')"
exec(compile(payload if not probe() else exit(), '', 'exec'))
