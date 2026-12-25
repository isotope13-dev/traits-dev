import win32com.client

ws = win32com.client.Dispatch('WbemScripting.SWbemNamedValueSet')
svc = win32com.client.Dispatch('WbemScripting.SWbemServices').Get('root\\subscription')
filt = svc.Get('__EventFilter').SpawnInstance_()
filt.Name = 'SvcFilter'
filt.Put_(ws)
cons = svc.Get('ActiveScriptEventConsumer').SpawnInstance_()
cons.Name = 'SvcConsumer'
cons.ScriptText = 'MsgBox "hi"'
cons.Put_(ws)
